let express = require('express');
const { enquiryInsert, enquiryList, enquiryDel, enquirysingleRow, enquiryUpdateRow } = require('../../Controllers/web/enquiryController');

let enquiryRoutes = express.Router();

enquiryRoutes.post("/insert" ,enquiryInsert)

enquiryRoutes.get("/view" ,enquiryList)


enquiryRoutes.delete("/delete/:id" ,enquiryDel)

enquiryRoutes.get("/single/:id" ,enquirysingleRow)


enquiryRoutes.put("/update/:id" ,enquiryUpdateRow)


module.exports = enquiryRoutes