function addTask(event){
	event.preventDefault() ;

	let input = document.getElementById("taskInput") ;
	let task = input.value ;

	if (task === ""){
		alert("please enter a task !") ;
		return ;
	}

	let check_box = document.createElement("radio")
	check_box.innerHTML = task ;

	document.getElementById("taskList").appendChild(li) ;

	input.value = "" ;
	
}