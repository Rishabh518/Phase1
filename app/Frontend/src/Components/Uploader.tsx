import { fetchAuthSession } from "aws-amplify/auth"
import { useState } from "react"



export default function Uploader(){
    const [uploading,setuploading]= useState(false)
    const [message,setmessage] =useState("")



    async function getusersub(){
        const user =  await fetchAuthSession()
        if(!user){
            return
        }
        console.log('user from getusersub',user)
        const sub = user.tokens?.idToken?.payload.sub;
        console.log('SUB------',sub)
        return sub
    };

    async function gets3url(key:string){
        const res = await fetch('https://qtfe0trguf.execute-api.us-east-1.amazonaws.com/prod/xuploadurl',{
            method:"POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({foldername:key})
        });

        console.log('res---- from gets3url',res)

        const data = await res.json();
        console.log(data);
        return data.url
    };

   async function uploadobject(file:File,path:string){
    return await fetch(path,{
        method:'PUT',
        headers:{
            "content-type":file.type
        },
        body:file
    })
   };

                                        {/* function for uploading  */}
   async function upload(event:any) {
    let status =""
    const file = event.target.files[0]
    if(!file) return 
    setuploading(true)
    const filename = file.name
    const filesize = file.size
    const starttime = performance.now()
    const sub = await getusersub();
    let timetaken:number;
    let endtime :number
    const objectid = crypto.randomUUID();
    try{

        await fetch('https://qtfe0trguf.execute-api.us-east-1.amazonaws.com/prod/xdbuploader',{
        method:"POST",
        headers:{
             "Content-Type": "application/json" 
        },
        body:JSON.stringify({
            usersub:sub,
            objectid:objectid,
            filename:filename,
            filesize:filesize,
            timetaken:"0",
            filetype:file.type,
            status: "Pending",
        })


    })

    const foldername = `${sub}/${objectid}`
    const url = await gets3url(foldername)
    console.log('URL------',url)

    await uploadobject(file,url)
    status = "Success"
    setmessage("Uploaded Succesfully" )
    
    endtime = performance.now();       
    timetaken = endtime - starttime; 
    }catch(err){
        console.log(err)
        setmessage("Error Uploading")
        status="Failed"
        endtime = performance.now();        
        timetaken = endtime - starttime; 
        
    }finally {
      setuploading(false) 
    }
   const finaltime = Math.round(timetaken/1000).toFixed(2)
    console.log('Time taken to upload', finaltime,"ms")
    
    console.log(status)

        await fetch('https://qtfe0trguf.execute-api.us-east-1.amazonaws.com/prod/xdbuploader',{
        method:"POST",
        headers:{
             "Content-Type": "application/json" 
        },
        body:JSON.stringify({
            usersub:sub,
            objectid:objectid,
            timetaken:finaltime,
            status: status,
            updateonly: true,
        })
    
   })
}



    


    return(
         <div className="  w-full flex justify-center center">
            <div className="my-80"> 
                

           <input type="file" onChange={upload} className=" bg-amber-300" />
            <br />
            {uploading && <p>Uploading...</p>}
            {message && <p>{message}</p>}
            </div>
            
        </div>
    )

}