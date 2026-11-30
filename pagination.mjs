export function pagination(page,total){if(total<=1)return '';let nums=Array.from({length:total},(_,i)=>i+1);if(total>7){nums=[1,2,3,'…',total-2,total-1,total];if(page>3&&page<total-2)nums.splice(4,0,page,'…')}return `<nav class="pagination" aria-label="Pagination"><button class="page-step" data-page="${page-1}" ${page===1?'disabled':''}><img src="studio-css-previous.svg" alt="">Previous</button><div class="pages">${nums.map(n=>typeof n==='number'?`<button data-page="${n}" ${n===page?'aria-current="page"':''} aria-label="Page ${n}">${n}</button>`:'<span>…</span>').join('')}</div><button class="page-step next" data-page="${page+1}" ${page===total?'disabled':''}>Next<img src="studio-css-next.svg" alt=""></button></nav>`}

export function linkedPagination(page,total,pageUrl){
  return pagination(page,total).replace(/<button([^>]*)data-page="(\d+)"([^>]*)>([\s\S]*?)<\/button>/g,(_,before,target,after,body)=>{
    const attributes=(before+after).replace(/\sdisabled/g,'');
    if(/disabled/.test(before+after))return '<span'+attributes+' aria-disabled="true">'+body+'</span>';
    return '<a'+attributes+' href="'+pageUrl(Number(target))+'">'+body+'</a>';
  });
}
