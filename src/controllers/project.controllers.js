import { User } from "../models/user.models.js";
import { Project } from "../project.model.js/";
import { ProjectMember } from "../models/projectmember.model.js/";
import { ApiResponse } from "../utils/api_response.js";
import { ApiError } from "../utils/api_error.js";
import { asyncHandler } from "../utils/async_handler.js";
import { EPROTOCOL } from "nodemailer/lib/errors.js";
import mongoose from "mongoose";


const getProjects = asyncHandler(async (req,res) => {

});
const getProjectByID = asyncHandler(async (req,res)=> {

});
const addMembersToProject = asyncHandler(async (req,res)=> {

});

const createProject = asyncHandler(async (req,res)=>{
    const {name,description} = req.body
    const project = await Project.create({
        name,
        description,
        createdBy: new mongoose.Types.ObjectId(req.user._id)
    });
    await ProjectMember.create(
        {
            user: new mongoose.Types.ObjectId(req.user._id),
            project: new mongoose.Types.ObjectId(project._id),
            role: UserRolesEnum.ADMIN
        }
    );
    return res
        .status(201)
        .json(
            new ApiResponse(
                201,
                project,
                "Project created Successfully"
            )
        );

});
const updateProject = asyncHandler(async (req,res)=>{

});


const deleteProject = asyncHandler(async (req, res)=>{

});
const deleteMember = asyncHandler(async (req, res)=>{

});

const getProjectMembers = asyncHandler(async(req,res)=>{

});
const updateMemberRole = asyncHandler(async(req,res) => {

});

export {
    addMembersToProject,createProject,deleteMember,getProjectByID, getProjects ,getProjectMembers,updateMemberRole,  deleteProject,updateProject
}