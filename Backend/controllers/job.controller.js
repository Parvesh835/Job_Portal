import { Job } from "../models/job.model";

export const postJob = async (req, res) => {
    try {
        const { tille, description, requirements, salary, location, jobType, experience, position, companyId } = req.body
        
        const userId = req.id;
        if (!tille|| !description|| !requirements|| !salary|| !location|| !jobType|| !experience|| !position|| !companyId) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            })
        }

        const job = await Job.create({
            title,
            description,
            requirements,
            salary,
            location,
            jobType,
            experience
        })
    } catch (error) {
        console.log(error)
    }
}