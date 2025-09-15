import express from 'express'
const app = express()
const PORT = 3000

//  array que contiene objetos
let users = [
    { id: 1, nombre: 'Juan', apellido: 'Lopez', foto: 'foto1.jpg' },
    { id: 2, nombre: 'Susana', apellido: 'Sosa', foto: 'foto2.jpg' }
]

//página de inicio
app.get('/', (req, res) => {
    res.send('API REST ful nodejs, express y datos en array')
})

//Obtener listado de usuarios
app.get('/users', (req, res) => {
    res.json(users)
})

//Obtener un usuario segun su id, pasando dato por request params
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id)
    user ? res.json(user) : res.status(404).send('user NO EXISTE')
})

//obtener imagen de un usuario por su id que pasamos por request params
//__direname nos da la url actual del proyecto, necesaria para escribir url absoluta
const __dirname = import.meta.dirname
app.get('/image/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id)
    user ? res.sendFile(__dirname + '/image/foto' + req.params.id + '.jpg') : res.status(404).send('user NO EXISTE')
})

//Escribir un nuevo usuario
//middleware necesario para interpretar el json enviado por body
app.use(express.json())

//request body
app.post('/users', (req, res) => {
    // console.log(req.body)
    const nvo_id = users.length + 1
    const nvo_user = {
        id: nvo_id,
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        foto: 'foto' + nvo_id + '.jpg'
    }
    users.push(nvo_user)
    res.status(201).json(nvo_user )
    //status 201 la solicitud se proceso con exito y se creo un nuevo recurso en el proceso
})

//Eliminar un usuario, usamos request query para pasar el ID http://localhost:3000/users?id=1
app.delete('/users', (req, res) => {
    const userIndex = users.findIndex(u => u.id == req.query.id)
    if(userIndex == -1) return res.status(404).send('user NO EXISTE')
    
    users.splice(userIndex, 1)
    res.status(204).send()
    //status ok. Solicitud procesada, respuesta sin contenido (NO CONTENT)
})

//Actualizar datos de un usuario
//combinacion request query (id) y body(nombre y apellido)
app.put('/users', (req, res) => {
    const user = users.find(u => u.id == req.query.id)
    if (!user) return res.status(404).send('user NO EXISTE')

    user.nombre = req.body.nombre
    user.apellido = req.body.apellido
    res.json(user)
})

//middleware para url con error y/o inexistentes
app.use((req, res) => {
    res.status(404).send('La pagina no existe')
})

//correr el servidor
app.listen(PORT, console.log(`Servidor corriendo http://localhost:${PORT}`))