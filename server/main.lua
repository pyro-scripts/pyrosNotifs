RegisterCommand("svannounce", function(source, message)
	if IsPlayerAceAllowed(source, Config.AnnouncePerm) then
		TriggerClientEvent('pyrosNotifs:sendCustomNotification', -1, 'Server Announcement', message, '#D4AF37', 'fa-bullhorn', 10000)
	else
		TriggerClientEvent('pyrosNotifs:send', source, 'Error!', 'Insufficient Permissions!', 'error', 5000)
end)