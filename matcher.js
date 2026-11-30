(function(root){
 const normalize=s=>String(s??'').normalize('NFKC').replace(/[\u200b-\u200d\ufeff]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
 function matches(title,phrase){const p=normalize(phrase).replace(/^"|"$/g,'').trim();if(!p)return true;return new RegExp('(?:^|[^\\p{L}\\p{N}_])'+p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^\\p{L}\\p{N}_])','u').test(normalize(title));}
 if(typeof module!=='undefined')module.exports={matches};else root.TitleMatcher={matches};
})(globalThis);
