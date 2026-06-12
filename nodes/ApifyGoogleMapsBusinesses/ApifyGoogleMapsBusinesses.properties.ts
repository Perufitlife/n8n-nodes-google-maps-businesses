import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

// Helper functions for parameter extraction
function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value);
	}
	return { [paramName]: result };
}

function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	return {
		...defaultInput,
		// Search Queries (searchQueries)
		...getFixedCollectionParam(context, 'searchQueries', itemIndex, 'values', 'mapValues'),
		// Max results per query (maxResultsPerQuery)
		maxResultsPerQuery: context.getNodeParameter('maxResultsPerQuery', itemIndex),
		// Language (language)
		...getOptionalParam(context, 'language', itemIndex),
		// Max concurrent pages (maxConcurrency)
		maxConcurrency: context.getNodeParameter('maxConcurrency', itemIndex),
		// Visit business websites (includeWebsite)
		includeWebsite: context.getNodeParameter('includeWebsite', itemIndex),
		// Output format (outputFormat)
		outputFormat: context.getNodeParameter('outputFormat', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Search Queries",
    "name": "searchQueries",
    "description": "List of search queries to run on Google Maps (e.g., 'dentists in Miami', 'coffee shops near Times Square NYC').",
    "required": true,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": ""
          }
        ]
      }
    ]
  },
  {
    "displayName": "Max results per query",
    "name": "maxResultsPerQuery",
    "description": "Maximum number of businesses to extract per search query. Google Maps typically shows up to 120 results per search.",
    "required": false,
    "default": 100,
    "type": "number",
    "typeOptions": {
      "minValue": 1,
      "maxValue": 500
    }
  },
  {
    "displayName": "Language",
    "name": "language",
    "description": "Language code for results (e.g., 'en', 'es', 'fr'). Leave empty for default.",
    "required": false,
    "default": "en",
    "type": "string"
  },
  {
    "displayName": "Max concurrent pages",
    "name": "maxConcurrency",
    "description": "Number of browser pages to run in parallel. Default 1 avoids Google Maps rate-limiting and yields the highest success rate.",
    "required": false,
    "default": 1,
    "type": "number",
    "typeOptions": {
      "minValue": 1,
      "maxValue": 10
    }
  },
  {
    "displayName": "Visit business websites",
    "name": "includeWebsite",
    "description": "Whether to visit each business website to extract additional info (emails, social links). Slower but more data.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Output format",
    "name": "outputFormat",
    "description": "Choose 'json' for raw dataset only, 'html-report' to also generate a polished Lead List HTML report (KPIs, charts, scored lead table, agency-quality deliverable) saved to the run's key-value store under the key REPORT, or 'both'.",
    "required": false,
    "default": "json",
    "type": "options",
    "options": [
      {
        "name": "JSON only (default)",
        "value": "json"
      },
      {
        "name": "HTML Lead List report only",
        "value": "html-report"
      },
      {
        "name": "JSON + HTML Lead List report",
        "value": "both"
      }
    ]
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];