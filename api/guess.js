const {readToken,score}=require("../lib/words");
module.exports=(req,res)=>{
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
 try{
  const {puzzleId,guess,guessCount}=req.body||{};
  if(typeof guess!=="string"||!/^[A-Za-z]{5}$/.test(guess))return res.status(400).json({error:"Enter a five-letter word"});
  if(!Number.isInteger(guessCount)||guessCount<1||guessCount>6)return res.status(400).json({error:"Invalid guess count"});
  const p=readToken(puzzleId),w=p.words[p.index],s=score(guess.toUpperCase(),w.word),solved=s.every(x=>x==="ok"),finished=solved||guessCount===6;
  res.setHeader("Cache-Control","no-store, private");
  // Only disclose the answer and spell when the submitted guess solves the puzzle.
  return res.status(200).json({score:s,solved,finished,...(solved?{answer:w.word,spell:{word:w.word,name:w.name,description:w.description}}:{})});
 }catch(e){return res.status(400).json({error:e.message})}
};
