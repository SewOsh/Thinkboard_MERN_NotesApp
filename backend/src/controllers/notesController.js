import Note from '../models/Note.js';

export async function getAllNotes(_, res){
    //get the notes
    try{
      const notes = await Note.find().sort({createdAt:-1}); //sort by created at in descending order
      res.status(200).json(notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ message: "Error fetching notes" });
    }
  
} 

export async function getNoteById(req, res){
    //get the specific note by id
    try{
      const note = await Note.findById(req.params.id);
      if(!note){
        return res.status(404).json({ message: "Note not found" });
      }
      res.status(200).json(note);
    } catch (error) {
      console.error("Error fetching note:", error);
      res.status(500).json({ message: "Error fetching notes" });
    }
  
} 

export async function createNote(req, res){
  try{
    const {title,content} = req.body;
    const note = new Note({title,content});

    const savedNote = await note.save();
    res.status(201).json(savedNote);

  } catch (error) {
    console.error("Error creating notes:", error);
    res.status(500).json({ message: "Error creating notes" });
  }
}

export async function updateNote(req, res){
  //update a note
  try{
    const{title,content} = req.body;
    const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title,content});
    res.status(200).json({ message: "Note updated successfully" });
    if(!updatedNote){
      return res.status(404).json({ message: "Note not found" });
    }
  } catch (error) {
    console.error("Error updating note:", error);
    res.status(500).json({ message: "Error updating note" });
  }
}

export async function deleteNote(req, res){
    //delete a note
  try{
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if(!deletedNote){
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note deleted successfully" });

  } catch (error) {
    console.error("Error deleting note:", error);
    res.status(500).json({ message: "Error deleting note" });
  }
}