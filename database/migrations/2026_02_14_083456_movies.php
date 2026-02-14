<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *     protected $primaryKey = 'movie_id';
    * protected $fillable = [
    *     'poster',
    *     'title',
    *     'year',
    *     'rating',
    *     'description'
    * ];
     */
    public function up(): void
    {
        Schema::create('movies', function (Blueprint $table) {
            $table->id('movie_id');
            $table->string('poster');
            $table->string('title');
            $table->integer('year');
            $table->float('rating', 2, 1);
            $table->text('description');
            $table->boolean('favorite')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
