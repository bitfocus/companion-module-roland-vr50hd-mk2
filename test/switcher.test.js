import assert from 'node:assert/strict'
import { once } from 'node:events'
import net from 'node:net'
import { test } from 'node:test'
import { Switcher } from '../src/switcher.js'
import { UpgradeScripts } from '../src/upgrades.js'

test('waits for each answer before sending the next command, and follows the selected input', async (t) => {
	const connect = net.Socket.prototype.connect
	const server = net.createServer().listen(0, '127.0.0.1')
	await once(server, 'listening')
	// The switcher always uses port 8023
	t.mock.method(net.Socket.prototype, 'connect', function () {
		return connect.call(this, server.address().port, '127.0.0.1')
	})
	const inputs = []
	const refused = Promise.withResolvers()
	const device = new Switcher(
		{ host: '127.0.0.1' },
		{
			onStatus: () => {},
			onLog: (level, message) => level === 'warn' && refused.resolve(message),
			onProgramInput: () => inputs.push(device.programInput),
		},
	)
	t.after(() => {
		device.destroy()
		server.close()
	})

	const [socket] = await once(server, 'connection')
	const received = async () => (await once(socket, 'data')).toString()
	assert.equal(await received(), '\x02CPG:1;')
	device.send('PGM:9')
	socket.write('\x06')
	assert.equal(await received(), '\x02QPG;')
	socket.write('\x02QP')
	socket.write('G:2;')
	assert.equal(await received(), '\x02PGM:9;')
	socket.write('\x02QPG:4;\x02ERR:5;')
	assert.match(await refused.promise, /PGM:9: out of range/)
	assert.deepEqual(inputs, ['2', '4'])
})

test('numbers saved as text are converted', () => {
	const action = (actionId, value) => ({ actionId, options: { level: { isExpression: false, value } } })
	const { updatedActions } = UpgradeScripts[0](
		{ currentConfig: {} },
		{ config: null, actions: [action('audio_master_level', '100'), action('audio_master_level', '')], feedbacks: [] },
	)
	assert.deepEqual(updatedActions, [action('audio_master_level', 100)])
})
