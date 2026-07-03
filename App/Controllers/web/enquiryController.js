const enquiryModel = require("../../Models/userEnquiry.model")

let enquiryInsert = (req,res)=>{
    let {name,email,phone,message}=req.body

    let enquiry = new enquiryModel ({
        name,
        email,
        phone,
        message
    })
    enquiry.save().then(()=>{
        res.send({status:1, msg:"Enquiry Saved Succesfully"})
    
    }).catch((err)=>{
        res.send({status:0, msg:"Enquiry Error"})
    })
}

let enquiryList = async (req,res)=>{
    let enquiry = await enquiryModel.find()
    res.send({status:1 , enquiryList:enquiry})
}

let enquiryDel = async (req, res)=>{
    let enid = req.params.id;
    let enquiry = await enquiryModel.deleteOne({_id:enid});
    res.send({status:1, msg:"Enquiry Id Deleted Succesfully" , enquiry})
}

let enquirysingleRow = async (req,res)=>{
    let enId = req.params.id;
    let enquiry = await enquiryModel.findOne({_id:enId})
    res.send({status:1, enquiry})
}

let enquiryUpdateRow = async (req,res)=>{
    let enquiryId = req.params.id
    let {name,email,phone,message}=req.body

    let updateObj = {
        name,
        email,
        phone,
        message
    }
    let updateRes = await enquiryModel.updateOne({_id:enquiryId},updateObj)
    res.send({status:1, msg:"Enquiry Saved Succesfully" , updateRes})
}

module.exports={enquiryInsert,enquiryList,enquiryDel ,enquirysingleRow,enquiryUpdateRow}