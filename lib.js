(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Shoelace=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const inside=(x,a,b)=>Math.min(a,b)<=x&&x<=Math.max(a,b);
const on=(a,b,c)=>inside(c[0],a[0],b[0])&&inside(c[1],a[1],b[1]);
function meet(a,b,c,d){const p=cross(a,b,c),q=cross(a,b,d),r=cross(c,d,a),s=cross(c,d,b);return (p*q<0&&r*s<0)||(p===0&&on(a,b,c))||(q===0&&on(a,b,d))||(r===0&&on(c,d,a))||(s===0&&on(c,d,b));}
function analyse(input){
 const rows=String(input).trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<1776?1632:1776))).split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(rows.length<3||rows.length>20)throw new Error('أدخل من 3 إلى 20 رأسًا، رأسًا واحدًا في كل سطر.');
 const p=rows.map((x,i)=>{const m=x.match(/^(-?\d{1,4})\s*[,،]\s*(-?\d{1,4})$/);if(!m)throw new Error('السطر '+(i+1)+': أدخل عددين صحيحين، كل منهما من −9999 إلى 9999، وبينهما فاصلة.');return [+m[1],+m[2]];});
 if(new Set(p.map(x=>x.join(','))).size!==p.length)throw new Error('لا تكرّر أي رأس؛ يُغلق المضلع تلقائيًا.');
 const n=p.length,next=i=>p[(i+1)%n];
 for(let i=0;i<n;i++){const a=p[i],b=next(i),c=next(i+1);if(cross(a,b,c)===0&&((a[0]-b[0])*(c[0]-b[0])+(a[1]-b[1])*(c[1]-b[1]))>0)throw new Error('لا يجوز تداخل ضلعين أو تقاطعهما. رتّب الرؤوس على المحيط.');for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;if(meet(a,b,p[j],next(j)))throw new Error('لا يجوز تداخل ضلعين أو تقاطعهما. رتّب الرؤوس على المحيط.');}}
 const terms=p.map(([x,y],i)=>{const [xx,yy]=next(i);return {from:`(${x}, ${y})`,to:`(${xx}, ${yy})`,left:x*yy,right:y*xx,term:x*yy-y*xx};});
 const doubled=terms.reduce((sum,x)=>sum+x.term,0);return {terms,doubled,area:Math.abs(doubled)/2,ccw:doubled>0};
}
return {analyse};
}));
