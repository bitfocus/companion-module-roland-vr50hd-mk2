const numbered = (label, count) =>
	Array.from({ length: count }, (_, i) => ({ id: String(i), label: `${label} ${i + 1}` }))

export const PROGRAM_INPUTS = [...numbered('Input', 4), { id: '4', label: 'Still' }]
export const INPUTS = numbered('Input', 4)
export const STILLS = numbered('Still', 4)
export const MEMORIES = numbered('Memory', 8)
export const CAMERAS = numbered('Camera', 6)

export const INPUT_TYPES = [
	{ id: '0', label: 'SDI' },
	{ id: '1', label: 'HDMI' },
	{ id: '2', label: 'Composite' },
	{ id: '3', label: 'RGB/Component' },
]

export const AUX_SOURCES = [
	...numbered('Input', 4),
	{ id: '4', label: 'PinP' },
	{ id: '5', label: 'PinP/Key' },
	{ id: '6', label: 'PGM' },
]

export const PINP_SOURCES = [
	{ id: '0', label: 'SDI 1' },
	{ id: '1', label: 'SDI 2' },
	{ id: '2', label: 'SDI 3' },
	{ id: '3', label: 'SDI 4' },
	{ id: '4', label: 'HDMI 1' },
	{ id: '5', label: 'HDMI 2' },
	{ id: '6', label: 'HDMI 3' },
	{ id: '7', label: 'HDMI 4' },
	{ id: '8', label: 'Composite 1' },
	{ id: '9', label: 'Composite 2' },
	{ id: '10', label: 'RGB/Component 1' },
	{ id: '11', label: 'RGB/Component 2' },
]

export const AUDIO_CHANNELS = [
	{ id: '0', label: 'Channel 1' },
	{ id: '1', label: 'Channel 2' },
	{ id: '2', label: 'Channel 3' },
	{ id: '3', label: 'Channel 4' },
	{ id: '4', label: 'Channels 5/6' },
	{ id: '5', label: 'Channels 7/8' },
	{ id: '6', label: 'Channels 9/10' },
	{ id: '7', label: 'Channels 11/12' },
]

export const TRANSITIONS = [
	{ id: '0', label: 'Cut' },
	{ id: '1', label: 'Mix' },
	{ id: '2', label: 'Wipe' },
]
