export type FormReceipt={success:true;status:'received';submissionId:string;receivedAt:string};

export function validReceivedAt(value:unknown):value is string {
 if(typeof value!=='string')return false;
 const match=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,9})?(Z|[+-]\d{2}:\d{2})$/.exec(value);
 if(!match)return false;
 const [,year,month,day,hour,minute,second,zone]=match;
 const y=Number(year),m=Number(month),d=Number(day);
 const leap=y%4===0&&(y%100!==0||y%400===0);
 const days=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31];
 if(m<1||m>12||d<1||d>days[m-1]||Number(hour)>23||Number(minute)>59||Number(second)>59)return false;
 if(zone!=='Z'&&(Number(zone.slice(1,3))>23||Number(zone.slice(4,6))>59))return false;
 return Number.isFinite(Date.parse(value));
}

export function isFormReceipt(value:unknown):value is FormReceipt {
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 const receipt=value as Record<string,unknown>;
 return receipt.success===true&&receipt.status==='received'
  &&typeof receipt.submissionId==='string'&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/.test(receipt.submissionId)
  &&validReceivedAt(receipt.receivedAt);
}

export async function readFormReceipt(response:Response):Promise<FormReceipt> {
 if(response.status!==201||response.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')throw new Error('Unconfirmed receipt');
 const receipt:unknown=await response.json();
 if(!isFormReceipt(receipt))throw new Error('Unconfirmed receipt');
 return receipt;
}
