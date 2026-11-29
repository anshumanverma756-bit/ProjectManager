import { User } from "../models/user.models.js";
import { Project } from "../project.model.js/";
import { ProjectMember } from "../models/projectmember.model.js/";
import { ApiResponse } from "../utils/api_response.js";
import { ApiError } from "../utils/api_error.js";
import { asyncHandler } from "../utils/async_handler.js";
import { EPROTOCOL } from "nodemailer/lib/errors.js";


const getProjects = asyncHandler(async (req,res) => {

});
const getProjectByID = asyncHandler(async (req,res)=> {

});
const addMembersToProject = asyncHandler(async (req,res)=> {

});

const createProject = asyncHandler(async (req,res)=>{

});


const getProjectByID = asyncHandler(async(req,res)=>{

});

const createProject = asyncHandler(async(req,res)=>{

}) 


const deleteProject = asyncHandler(async (req, res)=>{

})
const deleteMember = asyncHandler(async (req, res)=>{

})

const getProjectMembers = asyncHandler(async(req,res)=>{

});
const updateMemberRole = asyncHandler(async(req,res) => {

});

export {
    addMembersToProject,createProject,deleteMember,getProjectByID, getProjects ,getProjectMembers
}