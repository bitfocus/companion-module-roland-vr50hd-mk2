# Roland VR-50HD MK II

Controls a Roland VR-50HD MK II video switcher over the network.

Enter the address of the switcher. The module uses port 8023, which can't be changed on the switcher.

## Actions

- Select the video input, the AUX video, and the sources of the inputs, stills, PinP and PinP/Key
- Select the transition effect and time
- Turn PinP, PinP/Key, Still Key, Output Fade and Freeze/User Logo on or off
- Set the audio level of an input or the main output
- Recall a memory
- Recall a preset memory on a remote camera
- Reset the USB connection

There are ready-made buttons for the video inputs and the memories.

## Feedback

- **Video input is selected** follows the switcher, also when the input is changed on its panel.

## Variable

- `program_input`: the selected video input, such as `Input 1` or `Still`

## When a command doesn't work

The connection's log shows the reason when the switcher refuses a command.
Inputs 3 and 4 only have SDI and HDMI sources, for example.
