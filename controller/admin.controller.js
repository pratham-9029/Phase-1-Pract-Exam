import userModel from "../models/userModel.js";

const adminControllers = {
    adminDashboard(req,res){
        return res.render('index');
    },

    addUserPage(req,res){
        return res.render('./pages/addUsers')
    },
    async addUser(req,res){

        req.body.image = req.file.path;
        
        await userModel.create(req.body);
        console.log("User Created");
        
        res.redirect('/admin/add-user');
    },
    async viewUserPage(req, res){
        const users = await userModel.find();
        return res.render('./pages/viewUsers', { users });
    }

}

export default adminControllers;