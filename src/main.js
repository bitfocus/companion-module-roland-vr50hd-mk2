import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { PROGRAM_INPUTS } from './choices.js'
import { getConfigFields } from './config.js'
import { getFeedbacks } from './feedbacks.js'
import { getPresets } from './presets.js'
import { Switcher } from './switcher.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class RolandInstance extends InstanceBase {
	/** @type {Switcher | undefined} */
	device

	async init(config) {
		this.setActionDefinitions(getActions(this))
		this.setFeedbackDefinitions(getFeedbacks(this))
		this.setVariableDefinitions({ program_input: { name: 'Selected video input' } })
		const { structure, presets } = getPresets()
		this.setPresetDefinitions(structure, presets)
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.device = new Switcher(
			{ host: config.host },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
				onProgramInput: () => this.#showProgramInput(),
			},
		)
		this.#showProgramInput()
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}

	#showProgramInput() {
		const input = PROGRAM_INPUTS.find(({ id }) => id === this.device?.programInput)
		this.setVariableValues({ program_input: input?.label })
		this.checkFeedbacks('program_input')
	}
}
