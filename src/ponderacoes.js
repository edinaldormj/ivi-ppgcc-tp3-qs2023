export function calcular(pesos, unidades){
 const meios=pesos.map(w=>Math.round(2*w)),total=meios.reduce((a,b)=>a+b,0);
 if(!total)return null;
 const produtos=unidades.map(row=>row.reduce((v,x,i)=>v+x*meios[i],0));
 const ordem=produtos.map((_,i)=>i).sort((a,b)=>produtos[b]-produtos[a]);
 const postos=new Array(ordem.length);
 ordem.forEach((idx,i)=>{postos[idx]=i&&produtos[idx]===produtos[ordem[i-1]]?postos[ordem[i-1]]:i+1});
 return {postos,indices:produtos.map(x=>x/(10*total)),fracao:meios.map(w=>w/total)}
}
