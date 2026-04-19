import db from '../DB/DB.js';

const uploadcontact = async (req, res) =>{
  
    try {
      const { contacts } = req.body;

      if (!contacts || !Array.isArray(contacts)) {
        return res.status(400).json({ error: "Invalid contacts data" });
      }

      const values = contacts.map(c => [
        c.name,
        c.email,
        c.phone
      ]);

      const [result] = await db.query(
        'INSERT INTO contacts (Full_Name, Email, Phone_Number) VALUES ?',
        [values]
      );

      res.status(201).json({
        message: "Contacts uploaded successfully",
        insertedRows: result.affectedRows
      });

    } catch (error) {
      console.error('Error uploading contact:', error);
      res.status(500).json({ error: 'Failed to upload contact' });
    }
};

const getcontacts = async (req, res) =>{
    try {
        const contacts = await db.query('SELECT * FROM contacts');
        res.status(200).json(contacts[0]);
      } catch (error) {
        console.error('Error fetching contacts:', error);
        res.status(500).json({ error: 'Failed to fetch contacts' });
      }
};

const updatecontact = async (req, res) =>{
    try {
        const { name, email, phone , id } = req.body;
        const [result] = await db.query(
          'UPDATE contacts SET Full_Name = ?, Email = ?, Phone_Number = ? WHERE Contact_id = ?',
          [name, email, phone, id]
        );
        res.status(200).json(result.affectedRows);
      } catch (error) {
        console.error('Error updating contact:', error);
        res.status(500).json({ error: 'Failed to update contact' });
      }
};

const deletecontact = async (req, res) =>{
  try {
    const { contacts } = req.body;

    if (!contacts || !Array.isArray(contacts)) {
      return res.status(400).json({ error: "Invalid data" });
    }

    const ids = contacts.map(c => c.id);

    if (ids.length === 0) {
      return res.status(400).json({ error: "No IDs provided" });
    }

    const placeholders = ids.map(() => '?').join(',');

    const [result] = await db.query(
      `DELETE FROM contacts WHERE Contact_id IN (${placeholders})`,
      ids
    );

    res.status(200).json({
      message: "Contacts deleted successfully",
      deletedRows: result.affectedRows
    });

  } catch (error) {
    console.error('Error deleting contacts:', error);
    res.status(500).json({ error: 'Failed to delete contacts' });
  }
};
   

export {
    uploadcontact,
    getcontacts,
    updatecontact,
    deletecontact 
}