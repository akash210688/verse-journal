export function sanitizeText(text: string){
  let s = text ?? ''
  const r = /\s\s+/g
  while(r.test(s)){
    s = s.replace(r,' ')
  }
  return s.trim()
}
