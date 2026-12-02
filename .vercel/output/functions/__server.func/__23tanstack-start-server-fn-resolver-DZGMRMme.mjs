//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DZGMRMme.js
var manifest = {
	"5342c6ae613c94cd6ebf823e1ef7446cb724b95c94b598477c5d0b8e5e7855e8": {
		functionName: "generateMonthlyReport_createServerFn_handler",
		importer: () => import("./_ssr/ai.functions-DI_joZRh.mjs")
	},
	"a8f166ba6b16303b485b46821c666bfd4a43784a8160d1d86c2f4b21d727d8d6": {
		functionName: "analyzeHabits_createServerFn_handler",
		importer: () => import("./_ssr/ai.functions-DI_joZRh.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
