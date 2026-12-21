import { notFound } from "next/navigation";
import { getRows,modules,type Module } from "@/lib/data";
import { AdminRecords } from "@/components/admin-editor";
export const dynamic="force-dynamic";
export default async function ModulePage({params}:{params:Promise<{module:string}>}){const {module}=await params;if(!(module in modules))notFound();const table=module as Module;const rows=await getRows(table,true);return <AdminRecords table={table} rows={rows}/>}
