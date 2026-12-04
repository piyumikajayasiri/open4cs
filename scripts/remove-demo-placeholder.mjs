import mongoose from "mongoose";
import { config } from "dotenv";
import Gemstone from "../src/models/Gemstone.ts";
import Evaluation from "../src/models/Evaluation.ts";
import AdminAudit from "../src/models/AdminAudit.ts";
config({path:".env.local",quiet:true});
const args=process.argv.slice(2);if(args.some(arg=>!["--dry-run","--apply"].includes(arg))||args.includes("--apply")&&args.includes("--dry-run"))throw new Error("Use --dry-run or --apply.");
const id="6abb812477a2f95b4790857f",name="Ea distinctio Solut";let session;
try{
 await mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:10000});await AdminAudit.init();session=await mongoose.startSession();
 const result=await session.withTransaction(async()=>{
  const before=await Gemstone.findById(id).session(session).lean();if(!before)return {mode:args.includes("--apply")?"APPLY":"PREVIEW",removed:0,alreadyAbsent:true};
  if(before.name!==name||before.code!=="CONSECTETUR VEL ENIM")throw new Error("The target record changed. Refusing to delete another catalogue entry.");
  const linked=await Evaluation.countDocuments({$or:[{gemstoneId:before._id},{"inputSnapshot.catalogueId":id},{"catalogueSnapshot._id":{$in:[id,before._id]}}]}).session(session);
  if(linked)throw new Error("The placeholder is referenced by saved evaluations. Removal was not performed.");
  if(args.includes("--apply")){
   const deleted=await Gemstone.deleteOne({_id:before._id,name,code:before.code,updatedAt:before.updatedAt},{session});if(deleted.deletedCount!==1)throw new Error("The target changed during removal.");
   await AdminAudit.create([{actorId:"SCRIPT:remove-demo-placeholder",actorName:"Demo preparation script",action:"CATALOGUE_PLACEHOLDER_REMOVED",entity:"CATALOGUE",entityId:id,summary:"Removed the unreferenced placeholder catalogue entry before the supervisor demonstration.",before,after:null}],{session});
  }
  return {mode:args.includes("--apply")?"APPLY":"PREVIEW",name,linkedEvaluations:linked,removed:args.includes("--apply")?1:0,removalReady:true};
 },{readConcern:{level:"snapshot"},writeConcern:{w:"majority"}});console.log(JSON.stringify(result));
}catch(error){console.error(error.name+": "+(/target|placeholder/.test(error.message)?error.message:"Unable to complete the audited removal."));process.exitCode=1;}
finally{if(session)await session.endSession();await mongoose.disconnect();}
