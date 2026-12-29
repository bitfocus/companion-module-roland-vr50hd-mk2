import { combineRgb } from '@companion-module/base'
import { PROGRAM_INPUTS } from './choices.js'

export const SELECTED_STYLE = { color: combineRgb(255, 255, 255), bgcolor: combineRgb(255, 0, 0) }

export function getFeedbacks(instance) {
	return {
		program_input: {
			type: 'boolean',
			name: 'Video input is selected',
			defaultStyle: SELECTED_STYLE,
			options: [{ type: 'dropdown', id: 'source', label: 'Source', default: '0', choices: PROGRAM_INPUTS }],
			callback: ({ options }) => instance.device?.programInput === options.source,
		},
	}
}
