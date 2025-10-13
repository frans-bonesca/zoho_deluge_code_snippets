// There is no traditional for loop in Deluge to my knowlegde
// A workaround is the following code to achieve the same
// Create a loop for 10 times
/*
Zoho CRM Deluge
*/
times = 10;
iterations = repeat("a",times).toList("");
count = 0;
for each  iteration in iterations
{
	count = count + 1;
	info count;
}
/*
Zoho Creator Deluge
toList("") adds an extra item (empty) to the list
*/
times = 10;
iterations = repeat("a",times-1).toList("");
count = 0;
for each  iteration in iterations
{
	count = count + 1;
	info count;
}	
