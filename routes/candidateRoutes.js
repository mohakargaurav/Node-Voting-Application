
const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Candidate = require('../models/candidate');
const {
    jwtAuthMiddleware,
    generateToken
} = require('../jwt');


const checkAdminRole = async (userID) => {
    try {
        const user = await User.findById(userID);

        if (!user) {
            return false;
        }

        return user.role === 'admin';

    } catch (err) {
        console.log(err);
        return false;
    }
};

// ======================================
//post route to add a candidate
// ======================================

router.post('/',jwtAuthMiddleware, async (req, res) => {

    try {
        if(! await checkAdminRole(req.user.id))
            return res.status(403).json({message: 'user does not have a admin role'});
        
        const data = req.body; // Assuming the request body contains the candidate data

        // Create new user
        const newCandidate = new Candidate(data);

        // Save new User in MongoDB
        const response = await newCandidate.save();

        console.log('data saved successfully');

        res.status(200).json({
            response: response
        });

    } 
    
    catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Internal server error'
        });
    }
});


// ======================================
// PUT, Update candidate data 
// ======================================

router.put('/:candidateID',jwtAuthMiddleware, async (req, res) => {
    try{

         if(! await checkAdminRole(req.user.id))
            return res.status(403).json({message: 'user does not have a admin role'});
        const candidateID = req.params.candidateID;

        const updatedCandidateData = req.body;

        // Prevent direct password updates without hashing
       // delete updatedPersonData.password;

        const response = await Candidate.findByIdAndUpdate(
            candidateID,
            updatedCandidateData,
            {
                new: true,
                runValidators: true
            }
        )

        if (!response) {
            return res.status(404).json({
                error: 'Candidate not found'
            });
        }

        res.status(200).json({
            message: 'Candidate data updated successfully',
            candidate: response
        });

    }catch(err){
         console.log(err);

        res.status(500).json({
            error: 'Internal server error'
        });

    }
})

// ======================================
//DELETE, delete candidate data 
// ======================================

router.delete('/:candidateID', jwtAuthMiddleware, async (req, res) => {
    try{

         if(! await checkAdminRole(req.user.id))
            return res.status(403).json({message: 'user does not have a admin role'});

        const candidateID = req.params.candidateID;

        // Prevent direct password updates without hashing
        //delete updatedPersonData.password;

        const response = await Candidate.findByIdAndDelete(
            candidateID)

        if (!response) {
            return res.status(404).json({
                error: 'Candidate not found'
            });
        }

        res.status(200).json({
            message: 'Candidate data Deleted',
            candidate: response
        });

    }catch(err){
         console.log(err);

        res.status(500).json({
            error: 'Internal server error'
        });

    }
})

// ======================================
//Lets start voting  
// ====================================== 

router.post('/vote/:candidateId', jwtAuthMiddleware, async (req, res) => {
    //no admin can vote
    //user can only vote once

    candidateId = req.params.candidateId;
    userId = req.user.id;

    try{
        //find the candidate document  with the specific candidateID
        const candidate = await Candidate.findById(candidateId);
        if(!candidate){
            return res.status(400).json({ message : 'Candidate not found'});
        }

        const user = await User.findById(userId);
        if(!user){
            return res.status(400).json({ message : 'user not found'});
        }
        if(user.isVoted){
            res.status(400).json({ message : 'you have already voted'});
        }
        if(user.role == 'admin'){
            res.status(403).json({ message : 'admin is not allowed'});
        }

        candidate.votes.push({user: userId})
        candidate.voteCount++;
        await candidate.save();

        //update the user document 
        user.isVoted = true
        await user.save();

        res.status(200).json({ message : 'vote recorded succesfuly'});


    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal server error'});

    }
});

//vote count
router.get('/vote/count', async (req, res) => {
try{
    const candidate = await Candidate.find().sort({voteCount : 'desc'});

    //Map the candidate to only return there name and votecount 
    const voteRecord = candidate.map((data) => {
        return {
            party: data.party,
            count: data.voteCount
        }
    });

    return res.status(200).json(voteRecord);

}catch(err){
    console.log(err);
    res.status(500).json({error: 'Internal server error'});

}

});

//List of candidates
router.get('/list', async (req, res) => {
    try{
        const candidates = await Candidate.find(); 
        res.status(200).json({message: 'Candidates fetched successfully', count: candidates.length,
            candidates: candidates})

    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal server error'});

    }
});

module.exports = router;