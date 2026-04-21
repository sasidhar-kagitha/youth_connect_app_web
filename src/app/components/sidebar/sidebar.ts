import { Component } from "@angular/core";
import { Router, RouterLink,RouterLinkActive } from "@angular/router";
import { ToastrService } from "ngx-toastr";

@Component({
    standalone: true,
    selector: "app-sidebar",
    templateUrl: "./sidebar.html",
    styleUrl: "./sidebar.css",
    imports: [RouterLink,RouterLinkActive],
})
export class SidebarComponent {


    constructor(private router: Router,private toastr: ToastrService) { }

    onLogout(): void {
        localStorage.clear();
        this.router.navigate(["/login"]);
        this.toastr.success("You have been logged out successfully.");

    }

}