import {
	AUDIO_CHANNELS,
	AUX_SOURCES,
	CAMERAS,
	INPUTS,
	INPUT_TYPES,
	MEMORIES,
	PINP_SOURCES,
	PROGRAM_INPUTS,
	STILLS,
	TRANSITIONS,
} from './choices.js'

const AUDIO_COMMANDS = ['LM1', 'LM2', 'LM3', 'LM4', 'LS1', 'LS2', 'LS3', 'LS4']

const dropdown = (id, label, choices, description) => ({
	type: 'dropdown',
	id,
	label,
	default: '0',
	choices,
	description,
})

const levelField = {
	type: 'number',
	id: 'level',
	label: 'Level',
	description: '0 (-INF dB) to 127 (10.0 dB)',
	default: 0,
	min: 0,
	max: 127,
}

export function getActions(instance) {
	const send = (command) => instance.device?.send(command)
	const select = (name, command, field) => ({
		name,
		options: [field],
		callback: ({ options }) => send(`${command}:${options[field.id]}`),
	})
	const onOff = (name, command) =>
		select(
			name,
			command,
			dropdown('setting', 'Setting', [
				{ id: '0', label: 'Off' },
				{ id: '1', label: 'On' },
			]),
		)

	return {
		select_pgm: select('Select video input', 'PGM', dropdown('source', 'Source', PROGRAM_INPUTS)),
		select_transition_effect: select(
			'Select transition effect',
			'TRS',
			dropdown('transitioneffect', 'Transition effect', TRANSITIONS),
		),
		set_transition_time: select('Set video transition time', 'TIM', {
			type: 'number',
			id: 'transitiontime',
			label: 'Time',
			description: '0 (0.0 sec) to 40 (4.0 sec)',
			default: 1,
			min: 0,
			max: 40,
		}),
		set_pinp_onoff: onOff('Set the [PinP] button on/off', 'PIP'),
		set_pinpkey_onoff: onOff('Set the [PinP/Key] button on/off', 'PKY'),
		set_still_onoff: onOff('Set the [Still Key] button on/off', 'SKY'),
		set_outputfade_onoff: onOff('Set the [Output Fade] button on/off', 'FDE'),
		set_freeze_onoff: onOff('Set the [Freeze/User Logo] button on/off', 'ULF'),
		audio_input_level: {
			name: 'Set input audio level',
			options: [dropdown('audiochannel', 'Audio channel', AUDIO_CHANNELS), levelField],
			callback: ({ options }) => send(`${AUDIO_COMMANDS[options.audiochannel]}:${options.level}`),
		},
		audio_master_level: select('Set main output audio level', 'LMN', levelField),
		memory: select('Recall memory', 'MEM', dropdown('memory', 'Memory', MEMORIES)),
		select_aux: select('Select video for AUX bus', 'AUX', dropdown('source', 'Source', AUX_SOURCES)),
		select_video_input_source: {
			name: 'Select source video for video input',
			options: [
				dropdown('inputnumber', 'Input', INPUTS),
				dropdown('inputtype', 'Source', INPUT_TYPES, 'Inputs 3 and 4 only have SDI and HDMI'),
			],
			callback: ({ options }) => send(`VIS:${options.inputnumber},${options.inputtype}`),
		},
		select_still_source: select(
			'Select still image of the [Still] button',
			'STS',
			dropdown('stillsource', 'Still', STILLS),
		),
		select_stillkey_source: select(
			'Select source image for the Still Key',
			'SKS',
			dropdown('stillsource', 'Still', STILLS),
		),
		select_pinp_source: select('Select source video for PinP', 'PIS', dropdown('source', 'Source', PINP_SOURCES)),
		select_pinpkey_source: select(
			'Select source video for PinP/Key',
			'PKS',
			dropdown('source', 'Source', PINP_SOURCES),
		),
		camera: {
			name: 'Recall preset memory on remote camera',
			options: [dropdown('camera', 'Camera', CAMERAS), dropdown('memory', 'Memory', MEMORIES)],
			callback: ({ options }) => send(`CML:${options.camera},${options.memory}`),
		},
		resetusb: { name: 'Reset USB connection', options: [], callback: () => send('UVR') },
	}
}
