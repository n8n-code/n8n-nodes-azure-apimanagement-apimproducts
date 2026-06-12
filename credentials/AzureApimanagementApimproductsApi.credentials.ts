import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureApimanagementApimproductsApi implements ICredentialType {
        name = 'N8nDevAzureApimanagementApimproductsApi';

        displayName = 'Azure Apimanagement Apimproducts API';

        icon: Icon = { light: 'file:../nodes/AzureApimanagementApimproducts/azure-apimanagement-apimproducts.png', dark: 'file:../nodes/AzureApimanagementApimproducts/azure-apimanagement-apimproducts.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Apimanagement Apimproducts API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
