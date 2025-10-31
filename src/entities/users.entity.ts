import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'users', schema: 'public' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  user_id: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"'
  })
  username: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"'
  })
  password: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true
  })
  name: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true
  })
  email: string;

}
