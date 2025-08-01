// backendfolder/index.js
//Connect to mongodb using mongoose
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/', {
    dbName: 'nightMess',
    useNewUrlParser: true,
    useUnifiedTopology: true
}, err => err ? console.log(err) :
    console.log('Connected to database successfully'));


//Schema - define all the feilds to store data in database, It is also known as model
const AdminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    contact: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
});

const LoginSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    usertype: {
        type: String,
        required: true,
    },
});

const VendorSchema = new mongoose.Schema({
    messname: {
        type: String,
        required: true,
    },
    owner: {
        type: String,
        required: true,
    },
    vendor_address: {
        type: String,
        required: true,
    },
    vendor_contact: {
        type: String,
        required: true,
    },
    vendor_email: {
        type: String,
        required: true,
        unique: true,
    },
})

const ClientSchema = new mongoose.Schema({

    clientname: {
        type: String,
        required: true,
    },
    client_contact: {
        type: String,
        required: true,
    },
    client_email: {
        type: String,
        required: true,
        unique: true
    },
    client_balance: {
        type: Number,
        default: 0,
    }
})

const FoodSchema = new mongoose.Schema({

    foodname: {
        type: String,
        required: true,
    },
    des: {
        type: String,
        required: true,
    },
    price: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
    },
    vendor_email: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    }
})

const MoneySchema = new mongoose.Schema({
    balance: {
        type: Number,
        required: true,
    },
    clientname: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
    },
    email_user: {
        type: String,
        required: true,
    },
    email_vendor: {
        type: String,
    }
}, { timestamps: true })

const ImageSchema = new mongoose.Schema({
    path: {
        type: String,
        required: true,
    },
    filename: {
        type: String,
        required: true,
    }
})

const CartSchema = new mongoose.Schema({
  foodname: {
        type: String,
        required: true,
    },
    des: {
        type: String,
        required: true,
    },
    price: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
    },
    client_email: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    quantity: {
        type: Number,
        default: 0
    }
},{ timestamps: true })

const orderSchema = new mongoose.Schema({
  foodname: String,
  price: String,
  quantity: Number,
  image: String,
  des: String,
  client_email: String,
  status: String,
},{ timestamps: true });

const AdminData = mongoose.model('admindata', AdminSchema);
AdminData.createIndexes();
const LoginData = mongoose.model('logindata', LoginSchema);
LoginData.createIndexes();
const VendorData = mongoose.model('vendordata', VendorSchema);
VendorData.createIndexes();
const ClientData = mongoose.model('clientdata', ClientSchema);
ClientData.createIndexes();
const FoodData = mongoose.model('fooddata', FoodSchema);
FoodData.createIndexes();
const MoneyData = mongoose.model('moneydata', MoneySchema);
MoneyData.createIndexes();
const ImageData = mongoose.model('imagedata', ImageSchema);
ImageData.createIndexes();
const Cart = mongoose.model('Cart', CartSchema);
Cart.createIndexes();
const Order = mongoose.model('Order', orderSchema);
Order.createIndexes();


//create server
const express = require('express');

const session = require('express-session');
var cookieParser = require('cookie-parser');


const app = express();
const cors = require("cors");
console.log("service started at http://localhost:5000");
app.use(express.json());
app.use(cors());
app.use(cookieParser());


app.use(session({
    secret: "my-secrest-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 60000,
        httpOnly: false,
        domain: "localhost"
    }
}));

app.post("/check_login", async (req, res) => {
    try {
        const em = req.body.email;
        const ps = req.body.password;
        console.log(em);
        const user = await LoginData.findOne({ email: em, password: ps });
        console.log(user);

        session.email = em;
        session.usertype = user.usertype;
        session.isLoggedIn = true;


        res.json({
            usertype: user.usertype
        });
    } catch (e) {
        console.log("Error: Problem");
        console.log(e);
        res.status(500).json({ error: 'server error' });
    }
});



app.get("/isUser", async (req, res) => {
    console.log("The session is: ", session);
    if (session.isLoggedIn) {
        res.json({
            usertype: session.usertype,
            email: session.email
        });
    }
    else {
        res.json({
            "usertype": "no user"
        });
    }
});

app.get("/logout", async (req, res) => {
    session.isLoggedIn = false;
    session.email = "";
    session.usertype = "";
    res.json({
        "msg": "success"
    });
});


app.post("/register_admin", async (req, res) => {
    try {
        const data = req.body;
        console.log(data);
        const nm = req.body.name;
        const adr = req.body.address;
        const mobile = req.body.contact;
        const em = req.body.email;
        const pass1 = req.body.password;
        const pass2 = req.body.cpassword;
        const utype = "admin";

        const ad1 = new AdminData({ name: nm, address: adr, contact: mobile, email: em });
        const lgn = new LoginData({ email: em, password: pass1, usertype: utype });

        let result = await ad1.save();
        let result1 = await lgn.save();

        result = result.toObject();
        if (result) {
            res.json(
                {
                    "msg": "Data received and saved"
                }
            );
        }
        else {
            res.json(
                {
                    "msg": "Unable to save data"
                }
            );
        }
    }
    catch (e) {
        console.log(e);
        res.json(
            {
                "msg": "Error"
            }
        );
    }
});

app.post("/register_client", async (req, resp) => {


    try {

        const { name, contact, email, password } = req.body;

        utype = "client"

        const existingClient = await ClientData.findOne({ client_email: email });

        if (existingClient) {
            return resp.json({
                data: "exists",
                msg: "Client already registered",
            });
        }

        const newClient = new ClientData({ clientname: name, client_contact: contact, client_email: email, client_password: password });
        const lgn = new LoginData({ email: email, password: password, usertype: utype });

        let result = await newClient.save();
        let result1 = await lgn.save();

        result = result.toObject();

        if (result) {
            resp.json({
                data: "success",
                msg: "Client registered successfully",
            });
        }
        else {
            resp.json(
                {
                    "msg": "Unable to save data"
                }
            );
        }

    } catch (e) {
        console.error(e);
        resp.json({
            data: "error",
            msg: "Cannot save client data",
        });
    }


});

//Save Vendor Data
app.post("/register_vendors", async (req, res) => {
    try {
        const data = req.body;
        console.log(data);
        const nm = req.body.messname;
        const own = req.body.owner;
        const adr = req.body.address;
        const mobile = req.body.contact;
        const em = req.body.email;
        const pass1 = req.body.password;
        const pass2 = req.body.cpassword;
        const utype = "vendor";

        const ad1 = new VendorData({ messname: nm, owner: own, vendor_address: adr, vendor_contact: mobile, vendor_email: em });
        // 'nm' is the variable that is locally declared, i.e. in try box. 'storename' is the variable that is being created in the medical schema.
        // In 'ShowMed' the variables used will of medical schema as they store the collection of data.
        const lgn = new LoginData({ email: em, password: pass1, usertype: utype });

        let result = await ad1.save();
        let result1 = await lgn.save();

        result = result.toObject();
        if (result) {
            res.json(
                {
                    "msg": "Data received and saved"
                }
            );
        }
        else {
            res.json(
                {
                    "msg": "Unable to save data"
                }
            );
        }
    }
    catch (e) {
        console.log(e);
        res.json(
            {
                "msg": "Error"
            }
        );
    }
});

app.get("/show_clients", async (req, resp) => {
    try {
        const client = await ClientData.find();

        resp.json(client);

    } catch (err) {
        console.log(err);
        resp.status(500).json({ error: 'server error' });
    }
});


app.post("/get_wallet", async (req, res) => {
    try {
        console.log(session.email);
        if (session.isLoggedIn) {
            em = session.email
            const data = req.body;
            console.log(data);
            const bl = req.body.balance;
            console.log(em, bl);

            const ad1 = new MoneyData({ client_balance: bl });

            let result = await ad1.save();
            result = result.toObject();
            console.log(result);
            if (result) {
                res.json(
                    {
                        "msg": "Data received and saved"
                    }
                );
            }
            else {
                res.json(
                    {
                        "msg": "Unable to save data"
                    }
                );
            }
        }
        else {
            res.json({
                data: 'Failed',
                msg: 'Login Error'
            });
        }
    }
    catch (e) {
        console.log(e);
        res.json(
            {
                "msg": "Error"
            }
        );
    }
});




// Fix 1: Serve static files from the correct directory
app.use('/public/images', express.static('public/Images')); // Note the capital 'I' in Images

const multer = require('multer');
const path = require("path");

// Fixed multer storage configuration
const store = multer.diskStorage({
    destination: function (req, file, cb) {
        // Make sure this directory exists
        cb(null, './public/Images')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
})

const upload = multer({ storage: store })

// Updated API endpoint to handle both form data and file upload
app.post("/register_food", upload.single("file"), async (req, res) => {
    try {
        console.log(session.email);
        if (session.isLoggedIn) {
            const em = session.email;
            const data = req.body;
            console.log(data);
            const nm = req.body.foodname;
            console.log(req.body.foodname);

            const d = req.body.desp;
            const up = req.body.price;
            const ty = req.body.type;

            // Handle the uploaded file - store only filename
            let imagePath = '';
            if (req.file) {
                imagePath = req.file.filename;
            }

            console.log(nm, d, up, ty, imagePath);

            const ad1 = new FoodData({
                foodname: nm,
                des: d,
                price: up,
                type: ty,
                vendor_email: em,
                image: imagePath
            });

            let result = await ad1.save();
            result = result.toObject();
            console.log(result);

            if (result) {
                res.json({ success: true, msg: "Data received and saved" });
            } else {
                res.json({ success: false, msg: "Unable to save data" });
            }
        } else {
            res.json({
                success: false,
                data: "Failed",
                msg: "Login Error"
            });
        }
    } catch (e) {
        console.log(e);
        res.json({ success: false, msg: "Error" });
    }
});

// Keep the single upload endpoint as backup
app.post("/single", upload.single("image"), async (req, res) => {
    try {
        const { path, filename } = req.file
        const image = new ImageData({ path, filename })
        await image.save()
        res.send({ "msg": "Image Uploaded" })
    } catch (error) {
        res.send({ "error": "Unable to upload image" })
    }
})

// Fix 2: Corrected image retrieval endpoint
app.get("/img/:id", async (req, res) => {
    const { id } = req.params
    try {
        const image = await ImageData.findById(id)
        if (!image) {
            return res.status(404).send({ "msg": "Image not found" })
        }
        // Fix: Use path.join instead of this.path.join
        const imagePath = path.join(__dirname, "public", "Images", image.filename)
        res.sendFile(imagePath)
    } catch (error) {
        console.log(error)
        res.status(500).send({ "error": "Unable to get image" })
    }
})

// Fix 3: Alternative endpoint that matches your frontend URL pattern
app.get("/public/images/:filename", (req, res) => {
    const filename = req.params.filename;
    const imagePath = path.join(__dirname, "public", "Images", filename);

    // Check if file exists
    const fs = require('fs');
    if (fs.existsSync(imagePath)) {
        res.sendFile(imagePath);
    } else {
        res.status(404).send({ "error": "Image not found" });
    }
});

app.post("/update_admin", async (req, resp) => {
    try {
        const nm = req.body.name;
        const adr = req.body.address;
        const mobile = req.body.contact;
        const em = req.body.email;
        const filter = { email: em };
        const update = { name: nm, address: adr, contact: mobile };

        const result = await AdminData.findOneAndUpdate(filter, update, { new: true });
        console.log(result);
        resp.json({
            data: 'success',
            msg: 'Data Saved Successfully'
        });
    } catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot Save changes'
        });
    }
});

app.get("/show_vendors", async (req, resp) => {
    try {
        const vendor = await VendorData.find();
        console.log(vendor);
        resp.json(vendor);


    } catch (err) {
        console.log(err);
        resp.status(500).json({ error: 'server error' });
    }
});

app.get("/get_vendors", async (req, resp) => {
    try {
        console.log("entered in get vendor")
        if (session.isLoggedIn) {
            em = session.email;
            console.log("this is vendors email", em);
            const vendor = await VendorData.findOne({ email: em });
            console.log(vendor);

            resp.json(vendor);
        }

    }
    catch (err) {
        console.log(err);
        resp.status(500).json({ error: 'server error' });
    }
});

app.post("/update_vendors", async (req, resp) => {
    try {
        const snm = req.body.messname;
        const nm = req.body.owner;
        const adr = req.body.address;
        const mob = req.body.contact;
        const em = req.body.id;
        const filter = { email: em };
        console.log(filter);
        const update = { messname: snm, owner: nm, vendor_address: adr, vendor_contact: mob, vendor_email: em };
        console.log(update);
        const result = await VendorData.findOneAndUpdate(filter, update, { new: true }); //filter: condition on which document is updated. update: parameters of the documnent to be updated. new:true-> new updated document
        console.log(result);
        resp.json({
            data: 'success',
            msg: 'Data Saved Successfully'
        });
    } catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot save changes'
        });
    }
});

app.post("/delete_vendors", async (req, resp) => {
    try {
        const snm = req.body.messname;
        const nm = req.body.owner;
        const adr = req.body.address;
        const mob = req.body.contact;
        const em = req.body.id;
        const filter = { email: em };
        console.log(filter);
        const del = { messname: snm, owner: nm, vendor_address: adr, vendor_contact: mob, vendor_email: em };
        console.log(del);
        const result = await VendorData.findOneAndDelete(filter, del);
        console.log(result);
        resp.json({
            data: 'success',
            msg: 'Data Deleted Successfully'
        });
    } catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot save changes'
        });
    }
});


app.post("/change_pass", async (req, resp) => {
    try {
        if (session.isLoggedIn) {
            em = session.email
            const old = req.body.curr;
            const ps = req.body.pass;
            //const con=req.body.confirm;
            const filter = { email: em, password: old };

            const update = { password: ps };
            console.log(update);
            const result = await LoginData.findOneAndUpdate(filter, update, { new: true });
            console.log(result);
            resp.json({
                data: 'success',
                msg: 'Data Saved Successfully'
            });
        }
        else {
            resp.json({
                data: 'Failed',
                msg: 'Login To change'
            });
        }

    } catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot save changes'
        });
    }
});


app.get("/get_admin", async (req, resp) => {
    try {
        em = session.email;
        const admin = await AdminData.findOne({ email: em });
        console.log("get_admin : ", admin);
        resp.json(admin);
    }
    catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot get admin'
        });
    }
});

app.post("/update_admin_profile", async (req, resp) => {
    try {
        if (session.isLoggedIn) {
            em = session.email
            const nm = req.body.name;
            const add = req.body.address;
            const cont = req.body.contact;
            //const con=req.body.confirm;
            const filter = { email: em };

            const update = { name: nm, address: add, contact: cont };
            console.log(update);
            const result = await AdminData.findOneAndUpdate(filter, update, { new: true });
            console.log(result);
            resp.json({
                data: 'success',
                msg: 'Data Saved Successfully'
            });
        }
        else {
            resp.json({
                data: 'Failed',
                msg: 'No changes made'
            });
        }

    } catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot save changes'
        });
    }
});

app.get("/show_medicals", async (req, resp) => {
    try {
        const medical = await MedicalData.find();
        console.log(medical);
        resp.json(medical);


    } catch (err) {
        console.log(err);
        resp.status(500).json({ error: 'server error' });
    }
});

app.get("/get_vendor", async (req, resp) => {
    try {
        em = session.email;
        const vendor = await VendorData.findOne({ email: em });
        console.log("get_vendor : ", vendor);
        resp.json(vendor);
    }
    catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot get vendor'
        });
    }
});

app.post("/update_vendor_profile", async (req, resp) => {
    try {
        if (session.isLoggedIn) {
            em = session.email
            const nm = req.body.messname;
            const ow = req.body.owner;
            const add = req.body.address;
            const cont = req.body.contact;
            const filter = { email: em };

            const update = { messname: nm, owner: ow, address: add, contact: cont };
            console.log(update);
            const result = await VendorData.findOneAndUpdate(filter, update, { new: true });
            console.log(result);
            resp.json({
                data: 'success',
                msg: 'Data Saved Successfully'
            });
        }
        else {
            resp.json({
                data: 'Failed',
                msg: 'No changes made'
            });
        }

    } catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot save changes'
        });
    }
});

app.get("/get_client", async (req, resp) => {
    try {
        if (session.isLoggedIn) {
            em = session.email;
            console.log("this is email in session", em);
            const client = await ClientData.findOne({ client_email: em });
            console.log("get_vendor : ", client);
            resp.json(client);
        }
        else {
            resp.json({
                data: 'error',
                msg: 'Login First'
            });
        }

    }
    catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot get client'
        });
    }
});

app.post("/update_client_profile", async (req, resp) => {
    try {
        if (session.isLoggedIn) {
            em = session.email
            const nm = req.body.name;
            const cont = req.body.contact;
            const filter = { email: em };

            const update = { clientname: nm, client_contact: cont };
            console.log(update);
            const result = await ClientData.findOneAndUpdate(filter, update, { new: true });
            console.log(result);
            resp.json({
                data: 'success',
                msg: 'Data Saved Successfully'
            });
        }
        else {
            resp.json({
                data: 'Failed',
                msg: 'No changes made'
            });
        }

    } catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot save changes'
        });
    }
});


app.get("/show_medicine", async (req, resp) => {
    try {
        const em = session.email;
        const medicine = await MedicineData.find({ medical_email: em });

        if (medicine.length > 0) {
            console.log(medicine);
            resp.json(medicine);
        } else {
            resp.json({ msg: "No medicines found" });
        }
    } catch (err) {
        console.log(err);
        resp.status(500).json({ error: "Server error" });
    }
});


app.post("/get_profile", async (req, resp) => {
    try {
        const id = req.body.id;

        const medicine = await MedicineData.findOne({ _id: id });
        console.log(medicine);

        resp.json(medicine);
    }
    catch (err) {
        console.log(err);
        resp.status(500).json({ error: 'server error' });
    }
});

app.post("/update_profile", async (req, resp) => {
    try {
        const id = req.body.id;
        const nm = req.body.name;
        const c = req.body.com;
        const l = req.body.lic;
        const d = req.body.desp;
        const t = req.body.type;
        const p = req.body.uprice;
        const filter = { _id: id };
        console.log(filter);
        const update = { _id: id, medname: nm, company: c, license: l, des: d, type: t, u_price: p };
        console.log(update);
        const result = await MedicineData.findOneAndUpdate(filter, update, { new: true }); //filter: condition on which document is updated. update: parameters of the documnent to be updated. new:true-> new updated document
        console.log(result);
        resp.json({
            data: 'success',
            msg: 'Data Updated Successfully'
        });
    } catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot save changes'
        });
    }
});

app.get("/client_by_email/:email", async (req, res) => {
    try {
        const email = req.params.email;
        const client = await ClientData.findOne({ client_email: email });

        if (!client) return res.status(404).json({ msg: "Client not found" });

        res.json(client);
    } catch (e) {
        console.error(e);
        res.status(500).json({ msg: "Server error" });
    }
});

app.post("/recharge_client", async (req, res) => {
    if (session.isLoggedIn) {
        const em = session.email;
        try {
            console.log("email from session", em);
            console.log(req.body);
            const { balance, type, clientname, email_user } = req.body;

            const recharge = new MoneyData({
                balance: balance,
                clientname: clientname,
                type: type,
                email_user: email_user,
                email_vendor: em,
            });

            // Find the client by email
            const client = await ClientData.findOne({ client_email: email_user });

            if (!client) {
                return res.status(404).json({ status: "error", msg: "Client not found." });
            }

            let newBalance;

            if (type === "credit") {
                // Add balance
                newBalance = client.client_balance + parseFloat(balance);
            } else if (type === "debit") {
                // Check for sufficient balance before subtracting
                if (client.client_balance < parseFloat(balance)) {
                    return res.status(400).json({ status: "error", msg: "Insufficient client balance." });
                }
                newBalance = client.client_balance - parseFloat(balance);
            } else {
                return res.status(400).json({ status: "error", msg: "Invalid transaction type." });
            }

            // Update client balance in database
            await ClientData.updateOne(
                { client_email: email_user },
                { $set: { client_balance: newBalance } }
            );

            // Save the recharge record
            await recharge.save();

            res.json({ status: "success", msg: "Recharge recorded successfully." });

        } catch (err) {
            console.error(err);
            res.status(500).json({ status: "error", msg: "Recharge failed." });
        }
    } else {
        res.json({
            data: 'Failed',
            msg: 'Login Error'
        });
    }
});



app.get("/get_foods", async (req, res) => {
    try {
        const foods = await FoodData.find();
        res.json(foods);
    } catch (err) {
        console.error("Error fetching food:", err);
        res.status(500).json({ msg: "Server error" });
    }
});

app.post("/get_foodname", async (req, res) => {
    try {
        const foods = await FoodData.find();
        res.json(foods);
    } catch (err) {
        console.error("Error fetching food:", err);
        res.status(500).json({ msg: "Server error" });
    }
});


// Book Order Route
app.post('/api/book', async (req, res) => {
    const { email, cartItems, total } = req.body;

    const client = await Client.findOne({ client_email: email });
    if (!client) return res.status(404).send('User not found');

    if (client.client_balance < total) {
        return res.status(400).send('Insufficient balance');
    }

    // Update client balance
    client.client_balance -= total;
    await client.save();

    // Log money transaction
    await Money.create({
        balance: total,
        clientname: client.clientname,
        type: 'debit',
        email_user: email,
        email_vendor: email
    });

    res.send({ success: true });
});




app.post("/suggest_med", async (req, res) => {
    try {
        const keyword = req.body.keyword;
        const meds = await MedicineData.find({
            medname: { $regex: keyword, $options: "i" }
        }).limit();
        res.json(meds);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Server Error" });
    }
});

// Assuming client email is retrieved from session or JWT
app.post('/addtocart', async (req, res) => {
  if(session.isLoggedIn)
  {
    const client_email = session.email
    
    try {
    const {
      foodname,
      des,
      price,
      type,
      image,
      quantity,
    } = req.body;

    if (!client_email) {
      return res.status(400).json({ error: "Client not logged in" });
    }

    const cartItem = new Cart({
      foodname,
      des,
      price,
      type,
      image,
      quantity: quantity || 1,
      client_email
    });

    await cartItem.save();
    res.status(200).json({ message: "Item added to cart" });
  } catch (err) {
    console.error("Add to cart error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
  }
  else {
            resp.json({
                data: 'Failed',
                msg: 'Login To Add into Cart'
            });
        }
    
});


app.get("/show_cartdata", async (req, resp) => {
    try {
        if(session.isLoggedIn)
        {
            const em = session.email;
            const carts = await Cart.find({ client_email: em });
            console.log(carts);
            resp.json(carts);
        }
        else{
            resp.json({
                data: 'Failed',
                msg: 'Login First to See Data'
            });
        }


    } catch (err) {
        console.log(err);
        resp.status(500).json({ error: 'server error' });
    }
});


app.put("/update_cart_quantity", async (req, resp) => {
  try {
    if (session.isLoggedIn) {
      const { id, quantity } = req.body;

      await Cart.updateOne(
        { _id: id, client_email: session.email },
        { $set: { quantity: quantity } }
      );

      resp.json({ msg: "Quantity updated" });
    } else {
      resp.json({ data: "Failed", msg: "Login First to Update Quantity" });
    }
  } catch (err) {
    console.log(err);
    resp.status(500).json({ error: "server error" });
  }
});


app.delete("/remove_from_cart/:id", async (req, resp) => {
  try {
    if (session.isLoggedIn) {
      const id = req.params.id;

      await Cart.deleteOne({ _id: id, client_email: session.email });

      resp.json({ msg: "Item removed from cart" });
    } else {
      resp.json({ data: "Failed", msg: "Login First to Remove Item" });
    }
  } catch (err) {
    console.log(err);
    resp.status(500).json({ error: "server error" });
  }
});


app.delete("/clear_cart", async (req, resp) => {
  try {
    if (session.isLoggedIn) {
      await Cart.deleteMany({ client_email: session.email });

      resp.json({ msg: "Cart cleared" });
    } else {
      resp.json({ data: "Failed", msg: "Login First to Clear Cart" });
    }
  } catch (err) {
    console.log(err);
    resp.status(500).json({ error: "server error" });
  }
});


app.post("/confirm_order", async (req, resp) => {
  try {
    if (session.isLoggedIn) {
      const clientEmail = session.email;

      // Fetch client
      const client = await ClientData.findOne({ client_email: clientEmail });
      if (!client) {
        return resp.status(404).json({ msg: "Client not found" });
      }

      // Fetch cart items
      const cartItems = await Cart.find({ client_email: clientEmail });
      if (cartItems.length === 0) {
        return resp.status(400).json({ msg: "Cart is empty" });
      }

      // Calculate total amount
      let totalAmount = 0;
      cartItems.forEach(item => {
        totalAmount += item.quantity * parseFloat(item.price);
      });

      // Check balance
      if (client.client_balance < totalAmount) {
        return resp.json({
          data: "Failed",
          msg: "Insufficient balance",
        });
      }

      // Place each item as an order
      for (let item of cartItems) {
        const order = new Order({
          foodname: item.foodname,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          client_email: item.client_email,
          des: item.des,
          status: "Pending",
        });
        await order.save();
      }

      // Deduct balance
      client.client_balance -= totalAmount;
      await client.save();

      // ✅ Log transaction in MoneySchema
      const moneyLog = new MoneyData({
        balance: totalAmount,
        clientname: client.clientname,
        type: "Debit",
        email_user: client.client_email,
        email_vendor: "Booked by User",
      });
      await moneyLog.save();

      // Clear cart
      await Cart.deleteMany({ client_email: clientEmail });

      return resp.json({ msg: "Order confirmed" });
    } else {
      return resp.json({ data: "Failed", msg: "Login First to Place Order" });
    }
  } catch (err) {
    console.log(err);
    resp.status(500).json({ error: "Server error" });
  }
});



app.get("/show_orders", async (req, resp) => {
  try {
    if (session.isLoggedIn) {
      const orders = await Order.find({ client_email: session.email });
      resp.json(orders);
    } else {
      resp.json({
        data: "Failed",
        msg: "Login First to View Orders",
      });
    }
  } catch (err) {
    console.log(err);
    resp.status(500).json({ error: "server error" });
  }
});

app.get("/client_balance", async (req, resp) => {
  try {
    if (session.isLoggedIn) {
      const client = await ClientData.findOne({ client_email: session.email });
      resp.json({ balance: client.client_balance });
    } else {
      resp.json({ data: "Failed", msg: "Login First to See Balance" });
    }
  } catch (err) {
    console.log(err);
    resp.status(500).json({ error: "server error" });
  }
});


app.get("/cart_count", async (req, resp) => {
  try {
    if (session.isLoggedIn) {
      const items = await Cart.find({ client_email: session.email });

      let totalItems = 0;
      items.forEach((item) => {
        totalItems += item.quantity;
      });

      resp.json({ total: totalItems });
    } else {
      resp.json({ data: "Failed", msg: "Login First to See Cart" });
    }
  } catch (err) {
    console.log(err);
    resp.status(500).json({ error: "server error" });
  }
});





app.get("/show_orders_vendor", async (req, resp) => {
  try {
    if (session.isLoggedIn) {
      const orders = await Order.find();
      resp.json(orders);
    } else {
      resp.json({
        data: "Failed",
        msg: "Login First to View Orders",
      });
    }
  } catch (err) {
    console.log(err);
    resp.status(500).json({ error: "server error" });
  }
});

app.put("/confirm_order_status", async (req, res) => {
  try {
    const { id } = req.body;
    await Order.findByIdAndUpdate(id, { status: "Confirmed" });
    res.json({ msg: "Order confirmed" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to update status" });
  }
});


module.exports = app;

//start server on port 5000
app.listen(5000);
