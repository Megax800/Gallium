# TP DSW Romero Russmann

## Bugs & Issues

### Backend

- 18/3/26, al hacer un post de un objeto Chatroom se enviaban datos incorrectos a la base de datos
- 19/3/26, al implementar la ORM por primera vez, se creo una nueva base de datos llamada 'GallumDB' en lugar de utilizar la que ya estaba usandose: 'GalliumDB'
- 19/3/26, al implementar las relaciones de las clases en el ORM los objetos se creaban correctamente con las relaciones, pero al obtenerlos de la base de datos no se obtenian los datos de las relaciones correspondientes
- 3/4/26, al hacer una consulta de un objeto que contiene un arreglo de chatrooms no devuelve el arreglo de mensajes
- 8/4/26, al crear un objeto mensaje el back lo devuelve dentro de un objeto bajo la etiqueta data, el front no logra extraer el objeto mensaje del response y lo define como undefined
- 15/4/26, si hay usuarios creados con el mismo correo, al agregar integrantes a un chat grupal se agregan todos los usuarios que compartan ese correo
- 6/5/26, al cambiar el nombre del chat no cambiaba el nombre en la lista de chats
- 6/5/26, al eliminar un objeto, sea un usuario, un chat, etc. y buscas en el token el valor del id para comparar si tiene los permisos devuelve error, esto es debido a que el token no se creaba partiendo del id
- 6/5/26, el condicional que compara el id del usuario de un chat con el del administrador da siempre falso, debido a que se estaba comparando un string con un objeto
- 6/5/26, al borrar un chat, tambien se eliminan los usuarios del grupo de la base de datos
- 6/5/26, se cambiaban los valores de los mensajes al renderizar y crasheaba el front, se procesan todos los mensajes antes de renderizarlos para no tener que hacer calculos durante el renderizado
- 18/8/26, cuando se eliminaba un usuario de un grupo aparecian los mensajes pero al no tener nickname los mensajes se apilaban y podian pasar por un mensaje de otro usuario.
- 31/8/26, con la aplicacion en produccion los correos de verificacion no se envian

### Frontend

- 15/4/26, al enviar un input vacio ("") no realizaba las verificaciones que tenia asignadas
- 30/8/26, el usuario no puede registrarse, habia un error de tipeo en la direccion del endpoint que envia el correo de verificacion
- 30/8/26, no cargan las imagenes de las paginas, esto fue porque con la aplicacion en produccion las rutas a las imagenes usan otro formato

## Issues

- trabajar con la clase chatroom para grupos y dms agrega mucha complejidad a la logica a que si fueran dos clases distintas, a pesar de que dm en la base es lo mismo que un grupo pero con menos propiedades y no agrega nada que lo diferencie
- DM es propiedad de dos usuarios, a la hora de borrar un chat que hago, cual es el camino a seguir?

## Features

### Backend

### Frontend
