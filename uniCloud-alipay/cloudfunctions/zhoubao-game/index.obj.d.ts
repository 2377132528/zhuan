type AnyFunction = (...args : any[]) => Promise<any>

declare const getSummary : AnyFunction
declare const saveClearRecord : AnyFunction
declare const savePraise : AnyFunction
declare const getPraiseList : AnyFunction
declare const createPkRoom : AnyFunction
declare const joinPkRoom : AnyFunction
declare const startPkMatch : AnyFunction
declare const getPkRoom : AnyFunction
declare const syncPkProgress : AnyFunction
declare const leavePkRoom : AnyFunction

export {
  getSummary,
  saveClearRecord,
  savePraise,
  getPraiseList,
  createPkRoom,
  joinPkRoom,
  startPkMatch,
  getPkRoom,
  syncPkProgress,
  leavePkRoom
}
