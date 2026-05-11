import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

export class VerificarEmailApi implements ICredentialType {
	name = 'verificarEmailApi';
	displayName = 'Verificar Email API';
	icon: Icon = 'file:email.svg';
	documentationUrl = 'https://docs.n8n.io/integrations/creating-nodes/build/declarative-style-node/';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			typeOptions: { password: true },
			type: 'string',
			default: '',
		},
	];
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			qs: {
				api_key: '={{$credentials.apiKey}}',
			},
		},
	};
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.emailable.com',
			url: '/v1/verify',
			qs: {
				email: 'test@gmail.com',
			},
		},
	};
}
