import { Component, model } from '@angular/core';

@Component({
  selector: 'profile-photo',
  templateUrl: 'profile-photo.html',
  styleUrl: 'profile-photo.css',
})
export class ProfilePhoto {
  /** 双向绑定：父 [(avatarUrl)] ↔ 子 avatarUrl */
  readonly avatarUrl = model(
    'https://api.dicebear.com/7.x/avataaars/svg?seed=default',
  );

  /** 双向绑定：父 [(profileNote)] ↔ 子 profileNote */
  readonly profileNote = model('我是双向绑定的数据');

  randomizeAvatar(): void {
    const newSeed = Math.random().toString(36).substring(7);
    this.avatarUrl.set(
      `https://api.dicebear.com/7.x/avataaars/svg?seed=${newSeed}`,
    );
  }

  changeNote(): void {
    this.profileNote.set('子组件已修改：新备注内容');
  }
}
