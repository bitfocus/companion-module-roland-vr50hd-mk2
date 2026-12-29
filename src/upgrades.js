const NUMBER_OPTIONS = {
	set_transition_time: 'transitiontime',
	audio_input_level: 'level',
	audio_master_level: 'level',
}

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: numbers were text
	(_context, { actions }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		for (const action of actions) {
			const option = action.options[NUMBER_OPTIONS[action.actionId]]
			if (typeof option?.value !== 'string' || option.isExpression || !/^\s*\d+\s*$/.test(option.value)) continue
			option.value = Number(option.value)
			result.updatedActions.push(action)
		}
		return result
	},
]
