import { NodeConnectionTypes } from 'n8n-workflow';
import type { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class VerificarEmail implements INodeType {
	description: INodeTypeDescription = {
		// Basic node details will go here
        displayName: 'Verificar Email',
name: 'verificarEmail',
icon: 'file:email.png',
group: ['transform'],
version: 1,
subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
description: 'Verifica la validez de un correo electronico usando emailable.com',
defaults: {
	name: 'Verifcar Email',
},
usableAsTool: true,
inputs: [ NodeConnectionTypes.Main ],
outputs: [ NodeConnectionTypes.Main ],
credentials: [
	{
		name: 'verificarEmailApi',
		required: true,
	},
],
requestDefaults: {
	baseURL: 'https://api.emailable.com/v1/verify',
	headers: {
		Accept: 'application/json',
		'Content-Type': 'application/json',
	},
},
		properties: [
	{
		displayName: 'Direccion De Email',
		name: 'email',
		type: 'string',
        placeholder: 'test@domain.com',
		default:'',
		routing: {
            request:{
                qs:{
                    email:'={{$value}}',
                },
            },
        },
	},
	// Operations will go here

]
	};
}