import { useEffect, useState, useRef } from 'react';

export const SimpleForm = () => {

    const [formState, setFormState] = useState({
        matricula: '',
        nombre: '',
        apellidos: '',
        edad: '',
        universidad: '',
        carrera: ''
    });

    const { matricula, nombre, apellidos, edad, universidad, carrera } = formState;


    const inputMatriculaRef = useRef();

    const onInputChange = ({ target }) => {
        const { name, value } = target;
        setFormState({
            ...formState,
            [name]: value
        });
    };


    useEffect(() => {
        inputMatriculaRef.current.focus();
    }, []);


    useEffect(() => {
        console.log('Formulario actualizado', formState);
    }, [formState]);

    return (
        <>
            <h1>Formulario Login</h1>
            <hr />

            <input
                ref={inputMatriculaRef}
                type="text"
                name="matricula"
                placeholder="Matrícula"
                value={matricula}
                onChange={onInputChange}
            />

            <input
                type="text"
                name="nombre"
                placeholder="Nombre"
                value={nombre}
                onChange={onInputChange}
            />

            <input
                type="text"
                name="apellidos"
                placeholder="Apellidos"
                value={apellidos}
                onChange={onInputChange}
            />

            <input
                type="number"
                name="edad"
                placeholder="Edad"
                value={edad}
                onChange={onInputChange}
            />

            <input
                type="text"
                name="universidad"
                placeholder="Universidad"
                value={universidad}
                onChange={onInputChange}
            />

            <input
                type="text"
                name="carrera"
                placeholder="Carrera"
                value={carrera}
                onChange={onInputChange}
            />

            <button className="mt-2">Enviar</button>

            <hr />


            <p><strong>Matrícula:</strong> {matricula}</p>
            <p><strong>Nombre:</strong> {nombre}</p>
            <p><strong>Apellidos:</strong> {apellidos}</p>
            <p><strong>Edad:</strong> {edad}</p>
            <p><strong>Universidad:</strong> {universidad}</p>
            <p><strong>Carrera:</strong> {carrera}</p>
        </>
    );
};