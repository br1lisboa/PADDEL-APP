# NAVIGATION

navigate - go to the given screen, this will behave differently based on the navigator
goBack - go back to the previous screen, this will pop the current screen when used in a stack
reset - replace the navigation state of the navigator with the given state
preload - preload a screen in the background before navigating to it
setParams - merge new params onto the route's params
dispatch - send an action object to update the navigation state
setOptions - update the screen's options
isFocused - check whether the screen is focused
canGoBack - check whether it's possible to go back from the current screen
getState - get the navigation state of the navigator
getParent - get the navigation object of the parent screen, if any
addListener - subscribe to events for the screen
removeListener - unsubscribe from events for the screen
