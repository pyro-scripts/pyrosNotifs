RegisterNetEvent('pyrosNotifs:send')
AddEventHandler('pyrosNotifs:send', function(title, message, type, duration)
	local color, icon = "gray", "fa-circle-info"

	if type == "success" then
		color, icon = "#2ecc71", "fa-circle-check"
	elseif type == "error" then
		color, icon = "#e74c3c", "fa-circle-xmark"
	elseif type == "info" then
		color, icon = "#3498db", "fa-circle-info"
	elseif type == "warn" then
		color, icon = "#f39c12", "fa-triangle-exclamation"
	end

	SendNUIMessage({
		action = "notify",
		title = title or "Notification",
		message = message,
		color = color,
		icon = icon,
		duration = duration or 3000
	})
end)

RegisterNetEvent('pyrosNotifs:sendCustomNotification')
AddEventHandler('pyrosNotifs:sendCustomNotification', function(title, message, color, icon, duration)
	SendNUIMessage({
		action = "notify",
		title = title or "Notification",
		message = message or "",
		color = color or "#666",
		icon = icon or "fa-bell",
		duration = duration or 3000
	})
end)

RegisterNUICallback('notificationDone', function(_, cb)
	cb("ok")
end)



if Config.Debug == true then
	RegisterCommand("notify", function(source, args)
		local title = args[1] or "Test Title"
		local type = args[2] or "info"
		local duration = tonumber(args[3]) or 4000

		local message = table.concat(args, " ", 4)
		if message == "" then message = "This is a test notification!" end

		TriggerEvent('pyrosNotifs:send', title, message, type, duration)
	end, false)
end