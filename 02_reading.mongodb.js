use("management");

//db.employees.find()

//db.maintenance_requests.find()

//db.employees.find({salary:{$lt:30000}})

//db.employees.find({ salary: { $lte: 25000 } });

//db.employees.find({$or:[{salary:{$lt:40000}},{name:"Karan Singh "}]});

//db.employees.find({$and:[{salary:{$gt:25000}},{salary:{$lt:40000}}]});

//when user fetch specific data not all data from collection...
//db.employees.find({},{name:1,_id:0})  

//db.maintenance_requests.find().sort({assingnedTo : 1}).limit(3)

//skip some data and fetch remaining data
//db.maintenance_requests.find().sort({assignedTo: -1}).skip(1).limit(3)


