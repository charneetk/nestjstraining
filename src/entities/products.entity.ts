import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'products', schema: 'inventory' })
export class Product {
  @PrimaryGeneratedColumn('uuid')
  productId: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
  })
  brand: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  model_name: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  core: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  manufacturer: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  clock_speed: string;


  @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  ram_size: string;

  @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  storage_type: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  display_type: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  display_size: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  graphics_processor: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  screen_resolution: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  os: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  laptop_weight: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  special_features: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  warranty: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
    })
    average_battery_life: string;


    @Column({ type: 'double precision', nullable: true })
    price: number;


    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  description: string;

    @Column({
    type: 'text',
    collation: 'pg_catalog."default"',
    nullable: true,
    unique: true,
  })
  

    @Column({
    type: 'jsonb',
    default: () => `'{}'::jsonb`,
    nullable: false,
  })
  laptop_feature: object;

  
}
