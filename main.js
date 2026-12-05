'use strict';
const b=require('fs').readFileSync(0);
let c=0,s=0,mi=2147483647,ma=-2147483648;
const n=b.length;let i=0;
while(i<n){
  let g=1;
  if(b[i]===45){g=-1;i++;}
  let v=0;
  while(i<n&&b[i]>=48&&b[i]<=57){v=v*10+b[i]-48;i++;}
  const x=g<0?-v:v;
  c++;s+=x;if(x<mi)mi=x;if(x>ma)ma=x;
  while(i<n&&b[i]<=32)i++;
}
process.stdout.write(c+'\n'+s+'\n'+mi+'\n'+ma+'\n');
