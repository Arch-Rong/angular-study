import { Component, signal } from '@angular/core';
import { ProfilePhoto } from '../profile-photo/profile-photo';

@Component({
  selector: 'user-profile',
  templateUrl: 'user-profile.html',
  styleUrl: 'user-profile.css',
  imports: [ProfilePhoto],
})
export class UserProfile {
  /** 与 ProfilePhoto 的 avatarUrl model 双向绑定 */
  readonly avatarUrl = signal(
    'https://api.dicebear.com/7.x/avataaars/svg?seed=angular',
  );

  /** 与 ProfilePhoto 的 profileNote model 双向绑定 */
  readonly profileNote = signal('我是双向绑定的数据');
}
