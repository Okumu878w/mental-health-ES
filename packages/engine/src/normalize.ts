export function normalize(input:string):string {
 return input.replace(/[\u2018\u2019\u02BC]/g,"'").toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/(.)\1{2,}/g,'$1$1').replace(/[^\p{L}\p{N}\s']/gu,' ').replace(/\s+/g,' ').trim();
}
export function tokens(input:string):string[]{return normalize(input).split(' ').filter(Boolean)}
