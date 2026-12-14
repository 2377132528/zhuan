type AnyFunction = (...args : any[]) => Promise<any>

declare const getSummary : AnyFunction
declare const saveClearRecord : AnyFunction
declare const savePraise : AnyFunction
declare const getPraiseList : AnyFunction

export {
  getSummary,
  saveClearRecord,
  savePraise,
  getPraiseList
}
