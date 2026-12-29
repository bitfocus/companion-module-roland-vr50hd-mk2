import { combineRgb } from '@companion-module/base'
import { MEMORIES, PROGRAM_INPUTS } from './choices.js'
import { SELECTED_STYLE } from './feedbacks.js'

export function getPresets() {
	const preset = (text, actionId, options, feedbacks = []) => ({
		type: 'simple',
		name: text,
		style: { text, size: 14, color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) },
		steps: [{ down: [{ actionId, options }], up: [] }],
		feedbacks,
	})
	const presets = {}
	for (const { id, label } of PROGRAM_INPUTS)
		presets[`input_${id}`] = preset(label, 'select_pgm', { source: id }, [
			{ feedbackId: 'program_input', options: { source: id }, style: SELECTED_STYLE },
		])
	for (const { id, label } of MEMORIES) presets[`memory_${id}`] = preset(label, 'memory', { memory: id })
	const ids = Object.keys(presets)
	return {
		presets,
		structure: [
			{ id: 'inputs', name: 'Video inputs', definitions: ids.filter((id) => id.startsWith('input_')) },
			{ id: 'memories', name: 'Memories', definitions: ids.filter((id) => id.startsWith('memory_')) },
		],
	}
}
