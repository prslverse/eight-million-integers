'use strict';
const b=require('fs').readFileSync(0);
for(var c=0,s=0,n=b.length,i=0,j=0,mi=2147483647,ma=-2147483648,v,g=1;;){
  for(;i<n&&b[i]>32;i++);           // skip sampai akhir angka (whitespace)
  if(i>j){                          // ada angka di [j,i)
    v=g; for(var k=j;k<i;k++) v=9*v+b[k]-48;  // parse -> pake -48 (digit), g akumulasi
    // fix: v harus bisa negatif. 
  }
  ...
}
