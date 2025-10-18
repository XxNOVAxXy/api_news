const { Router } = require('express');
const { Profile } = require('../models/ProfileModel'); 

const router = Router();

router.get('/', async (req, res) => {
    try {        
        const profiles = await Profile.findAll();

        res.json(profiles);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener los perfiles' });
    }
});
    
    router.post('/', async (req, res) => {
    try {
        const { nombre } = req.body;

        
        if (!nombre) {
            return res.status(400).json({ message: 'El campo nombre es obligatorio.' });
        }

        
        const newProfile = await Profile.create({
            nombre: nombre
        });

        
        res.status(201).json(newProfile);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear el perfil' });
    }
});
    router.put('/:id', async (req, res) => {
    try {
        
        const { id } = req.params;
        
        const { nombre } = req.body;

        if (!nombre) {
            return res.status(400).json({ message: 'El campo nombre es obligatorio.' });
        }

        const profile = await Profile.findByPk(id);

        if (!profile) {
            return res.status(404).json({ message: 'Perfil no encontrado.' });
        }

        profile.nombre = nombre;
        await profile.save(); 
       
        res.json(profile);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar el perfil' });
    }
});

    router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const profile = await Profile.findByPk(id);
        if (!profile) {
            return res.status(404).json({ message: 'Perfil no encontrado.' });
        }

        await profile.destroy();

        res.status(204).send();

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar el perfil' });
    }
});

module.exports = router;