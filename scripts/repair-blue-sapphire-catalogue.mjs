import mongoose from "mongoose";
import { config } from "dotenv";
import Gemstone from "../src/models/Gemstone.ts";
import AdminAudit from "../src/models/AdminAudit.ts";
import { catalogueWriteFields, catalogueSelectionEligibility, normalizeCatalogueEntry, CATALOGUE_SHAPES } from "../src/lib/evaluation/catalogue-config.ts";
config({path:".env.local",quiet:true});
const args=process.argv.slice(2);if(args.some(arg=>!["--apply","--dry-run"].includes(arg))||args.includes("--apply")&&args.includes("--dry-run"))throw new Error("Use --apply or --dry-run.");
let session;
try{
 await mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:10000});await AdminAudit.init();session=await mongoose.startSession();
 const result=await session.withTransaction(async()=>{
  const before=await Gemstone.findOne({_id:"6abb70c9264b1e0fbc5d4205",name:"Blue Sapphire",code:"SAP-12"}).session(session).lean();
  if(!before)throw new Error("The expected catalogue entry changed. Review before repairing.");
  const shapes=(before.supportedShapes||[]).map(shape=>shape.trim().toUpperCase()).filter(shape=>CATALOGUE_SHAPES.includes(shape));
  const fields=catalogueWriteFields({...before,_id:String(before._id),supportedShapes:shapes});
  const reason=catalogueSelectionEligibility(normalizeCatalogueEntry({...before,...fields,_id:String(before._id)}));if(reason)throw new Error(reason);
  const changed=Object.entries(fields).some(([key,value])=>JSON.stringify(before[key])!==JSON.stringify(value));
  if(args.includes("--apply")&&changed){
   const updated=await Gemstone.findOneAndUpdate({_id:before._id,updatedAt:before.updatedAt},{$set:fields},{new:true,runValidators:true,session}).lean();if(!updated)throw new Error("The catalogue changed during repair.");
   await AdminAudit.create([{actorId:"SCRIPT:repair-blue-sapphire-catalogue",actorName:"Catalogue repair script",action:"CATALOGUE_CONFIG_REPAIRED",entity:"CATALOGUE",entityId:String(before._id),summary:"Corrected Blue Sapphire taxonomy, supported shape codes and evaluation mapping. No approval records changed.",before,after:updated}],{session});
  }
  return {mode:args.includes("--apply")?"APPLY":"PREVIEW",changed,name:before.name,configuration:fields,selectable:true,ruleApprovalUnchanged:true};
 });console.log(JSON.stringify(result));
}catch(error){console.error(error.name+": "+(error.message.includes("catalogue")||error.message.includes("expected")?error.message:"Unable to complete catalogue repair."));process.exitCode=1;}
finally{if(session)await session.endSession();await mongoose.disconnect();}
