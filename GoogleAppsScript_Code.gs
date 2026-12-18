/**
 * CSM Academy v1.6.0 — Drive quota monitor + existing upload bridge
 * Deploy as Web App: Execute as Me; access Anyone.
 * Keep Script Property CSM_UPLOAD_TOKEN unchanged from your existing deployment.
 */
const ROOT_FOLDER_NAME = "CSM_ACADEMY";
const PROP_TOKEN = "CSM_UPLOAD_TOKEN";
const MAX_BYTES = 15 * 1024 * 1024; // Existing bridge limit; do not raise without changing transport.
const MAX_THUMB_BYTES = 600 * 1024;

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const expected = PropertiesService.getScriptProperties().getProperty(PROP_TOKEN);
    if (!expected || !body.token || !safeEqual_(String(body.token), String(expected))) return json_({ok:false,error:"Unauthorized"});
    if (body.action === "storage") {
      const used = DriveApp.getStorageUsed();
      const limit = DriveApp.getStorageLimit();
      return json_({ok:true,used:used,limit:limit,available:Math.max(0,limit-used),checkedAt:new Date().toISOString()});
    }
    if (!body.base64 || !body.fileName || !body.mimeType) return json_({ok:false,error:"Missing file data"});
    const bytes = Utilities.base64Decode(body.base64);
    if (bytes.length > MAX_BYTES) return json_({ok:false,error:"File exceeds 15 MB. Current Apps Script bridge limit is not the Google Drive quota."});
    const visibility = body.visibility === "public" ? "public" : "private";
    const root = getOrCreateFolder_(ROOT_FOLDER_NAME);
    const evidence = getOrCreateFolderIn_(root, "02_BUKTI_LATIHAN");
    const portfolio = getOrCreateFolderIn_(root, "03_PORTOFOLIO");
    const target = visibility === "public" ? portfolio : evidence;
    const safeName = String(body.fileName).replace(/[\\/:*?"<>|#%{}~&]/g, "_").slice(0,120);
    const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd_HHmmss");
    const file = target.createFile(Utilities.newBlob(bytes, body.mimeType, stamp + "_" + safeName));
    if (visibility === "public") file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    let thumbnailUrl = "";
    if (body.thumbnailBase64) {
      const thumbBytes = Utilities.base64Decode(body.thumbnailBase64);
      if (thumbBytes.length <= MAX_THUMB_BYTES) {
        const thumbName = String(body.thumbnailName || (safeName + "_thumbnail.jpg")).replace(/[\\/:*?"<>|#%{}~&]/g, "_").slice(0,120);
        const thumb = target.createFile(Utilities.newBlob(thumbBytes, "image/jpeg", stamp + "_" + thumbName));
        if (visibility === "public") thumb.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        thumbnailUrl = "https://drive.google.com/thumbnail?id=" + thumb.getId() + "&sz=w640";
      }
    }
    return json_({ok:true,fileId:file.getId(),url:file.getUrl(),visibility:visibility,thumbnailUrl:thumbnailUrl});
  } catch (err) {
    return json_({ok:false,error:String(err && err.message || err)});
  }
}
function getOrCreateFolder_(name) { const it=DriveApp.getFoldersByName(name); return it.hasNext()?it.next():DriveApp.createFolder(name); }
function getOrCreateFolderIn_(parent,name) { const it=parent.getFoldersByName(name); return it.hasNext()?it.next():parent.createFolder(name); }
function safeEqual_(a,b) { if(a.length!==b.length)return false;let out=0;for(let i=0;i<a.length;i++)out|=a.charCodeAt(i)^b.charCodeAt(i);return out===0; }
function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
