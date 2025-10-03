import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html'
})
export class UserListComponent implements OnInit {
  users: any[] = [];
  newUser = { name: '', email: '' };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  deleteUser(userToDelete: any) {
  this.users = this.users.filter(user => user !== userToDelete);
}

searchTerm = '';

get filteredUsers() {
  return this.users.filter(user =>
    user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(this.searchTerm.toLowerCase())
  );
}



  addUser() {
    if (!this.newUser.name || !this.newUser.email) return;

    this.userService.addUser(this.newUser).subscribe(user => {
      this.users.push(user);
      this.newUser = { name: '', email: '' };
      alert('User added successfully!');
    });
  }
}
