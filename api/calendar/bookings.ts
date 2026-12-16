import {randomUUID} from 'node:crypto';
import {offer26} from '../../src/sw26.js';
import type { IncomingMessage, ServerResponse } from "node:http";
import { executeBookingWorkflow } from "../../src/server/bookingWorkflow.js";

function sendJson(res: ServerResponse | any, status: number, data: any) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, Idempotency-Key");
  if (typeof res.status === "function" && typeof res.json === "function") {
    return res.status(status).json(data);
  }
  res.statusCode = status;
  res.end(JSON.stringify(data));
}

async function parseJsonBody(req: IncomingMessage | any): Promise<any> {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (chunk: any) => {
      raw += chunk;
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
    req.on("error", () => resolve({}));
  });
}

export default async function handler(req: IncomingMessage | any, res: ServerResponse | any) {
  if (req.method === "OPTIONS") {
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "POST") {
    try {
      const data = await parseJsonBody(req);
      const idempotencyKey =
        (req.headers?.["idempotency-key"] as string) || data.idempotencyKey;

      const code=typeof data.swCode==='string'?data.swCode.trim():'';
      const note=offer26(data.treatmentName);
      const ref=randomUUID();
      async function bridge(action:string,booking?:string){
        const res=await fetch('https://slow-skin.shop/api/sw26',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+process.env.SW26_BRIDGE},body:JSON.stringify({action,code,ref,booking,day:data.dateStr,email:String(data.clientEmail||'').trim(),note}),signal:AbortSignal.timeout(6000)});
        return res.ok&&(await res.json()).ok===true;
      }
      delete data.swCode;
      if(code){
        if(!note||data.isOnlineConsultation||!process.env.SW26_BRIDGE||!await bridge('hold').catch(()=>false))return sendJson(res,409,{success:false,error:'Nie udało się potwierdzić rabatu. Sprawdź kod, e-mail z zaproszenia i datę do 31 stycznia lub skontaktuj się z recepcją.'});
        data.price=note;
        data.idempotencyKey=ref;
      }
      const result = await executeBookingWorkflow({
        ...data,
        idempotencyKey: code?ref:idempotencyKey,
      });

      if(code){
        if(result.bookingId)await bridge('confirm',result.bookingId).catch(()=>false);
        else if(!result.success)await bridge('release').catch(()=>false);
        if(!result.success&&result.bookingId)return sendJson(res,502,{success:false,error:'Zgłoszenie i rabat są zapisane. Recepcja musi potwierdzić termin. Zadzwoń pod numer 793 088 854.'});
      }
      if (!result.success) {
        return sendJson(res, result.statusCode, {
          success: false,
          error: result.error,
          bookingId: result.bookingId,
        });
      }

      return sendJson(res, 201, {
        success: true,
        bookingId: result.bookingId,
        eventId: result.eventId,
        calendarId: result.calendarId,
        htmlLink: result.htmlLink,
        googleAccount: result.googleAccount,
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      return sendJson(res, 500, {
        success: false,
        error: err.message || "Błąd zapisu rezerwacji.",
      });
    }
  }

  return sendJson(res, 405, { error: "Metoda niedozwolona" });
}
