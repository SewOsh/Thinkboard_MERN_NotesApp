import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try{
        const {success} = await ratelimit.limit("my-limit-key");

        if(!success){
            // console.log("Rate limit exceeded for requests");
            return res.status(429).json({ message: "Too many requests, Please try again later." });
        }
        next();
    }catch(error){
        console.error("Error occurred while checking rate limit:", error);
        next(error); // Pass the error to the next middleware
    }

}

export default rateLimiter;